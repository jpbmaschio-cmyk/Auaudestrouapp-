import { fixture } from "../session-fixture.mjs";
import { chromium, webkit, devices } from "playwright";
import { preview } from "vite";
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const headers = Object.fromEntries(
  JSON.parse(readFileSync("vercel.json"))
    .headers.at(-1)
    .headers.map((h) => [h.key, h.value]),
);
const server = await preview({
  plugins: [fixture],
  preview: { port: 4372, host: "127.0.0.1", headers, strictPort: true },
});
const origin = "http://127.0.0.1:4372/";
try {
  for (const d of [
    "desktop",
    "compact",
    "iPad Pro 11",
    "iPhone 14",
    "Pixel 7",
  ]) {
    const b = d.startsWith("i")
      ? await webkit.launch()
      : await chromium.launch({ executablePath: "/usr/bin/chromium" });
    try {
      const p = await b.newPage(
        devices[d] || {
          viewport: { width: d === "desktop" ? 1410 : 340, height: 850 },
        },
      );
      p.setDefaultTimeout(8000);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      await p.addInitScript(() => {
        Object.defineProperty(navigator, "share", {
          value: async (data) => {
            window.shared = data.url;
          },
        });
        Object.defineProperty(navigator, "clipboard", {
          value: {
            writeText: async (s) => {
              window.copied = s;
            },
          },
        });
      });
      const fit = async () =>
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          d,
        );
      const el = (s) => p.locator(s);
      await p.goto(origin + "conheca.html");
      await p.evaluate(() =>
        Promise.all([
          document.fonts.ready,
          ...[...document.images].map((img) => img.decode()),
        ]),
      );
      await p.screenshot({ path: "/tmp/land-" + d + ".png" });
      await fit();
      for (const btn of await el(".steps button").all()) {
        await btn.click();
        assert.equal(await btn.getAttribute("aria-pressed"), "true");
        await el("#screen").evaluate((pic) => pic.decode());
        assert(
          (await el("#screen").getAttribute("src")).includes(
            await btn.getAttribute("data-pic"),
          ),
        );
      }
      for (const summary of await el("summary").all()) await summary.click();
      await el("[data-share]").click();
      assert.equal(
        await p.evaluate(() => window.shared),
        "https://auaudestrouapp.vercel.app/",
      );
      await el('footer a[href="/marketing.html"]').click();
      await el("#filters button").first().waitFor();
      await p.screenshot({ path: "/tmp/lib-" + d + ".png" });
      const paths = new Set();
      for (const [i, count] of [10, 10, 5, 5, 8, 4].entries()) {
        await el("#filters button").nth(i).click();
        assert.equal(await el("article").count(), count);
        await fit();
        for (const link of await el("article a[download]").all()) {
          const href = await link.getAttribute("href");
          assert(existsSync("dist" + href), href);
          paths.add(href);
        }
        if (i === 5) {
          assert.equal(
            await el('article a[href^="https://wa.me/"]').count(),
            4,
          );
          await el("article button").first().click();
          assert(
            (await p.evaluate(() => window.copied)).includes(
              "auaudestrouapp.vercel.app",
            ),
          );
        }
      }
      assert.equal(paths.size, 38);
      await p.goto(origin + "#ajustes");
      await p.getByText("Compartilhar aplicativo").click();
      assert.equal(
        await p.evaluate(() => window.shared),
        "https://auaudestrouapp.vercel.app/",
      );
      assert.deepEqual(errors, []);
      console.log(d, "OK");
    } finally {
      await b.close();
    }
  }
} finally {
  server.httpServer.close();
}
