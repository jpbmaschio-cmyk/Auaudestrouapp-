import { chromium, webkit, devices } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
import { PNG } from "pngjs";
import jsQR from "jsqr";
import { existsSync, readFileSync } from "node:fs";
const root = "https://auaudestrouapp.vercel.app/";
const headers = Object.fromEntries(
  JSON.parse(readFileSync("vercel.json"))
    .headers.at(-1)
    .headers.map((h) => [h.key, h.value]),
);
const server = await preview({
  preview: { port: 4189, host: "127.0.0.1", strictPort: true, headers },
});
const local = "http://127.0.0.1:4189/";
try {
  for (const path of [
    "qr-auaudestrou.png",
    ...["tutores", "adestradores", "story", "compartilhar"].map(
      (s) => "divulgacao/" + s + ".png",
    ),
  ]) {
    const { data, width, height } = PNG.sync.read(readFileSync("dist/" + path));
    assert.equal(jsQR(new Uint8ClampedArray(data), width, height)?.data, root);
  }
  console.log("QRs validados");
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  assert(
    readFileSync("dist/robots.txt", "utf8").includes(root + "sitemap.xml"),
  );
  for (const [name, engine, width] of [
    ["compacto", chromium, 320],
    ["desktop", chromium, 1366],
    ["Pixel 7", chromium],
    ["iPhone 14", webkit],
    ["iPad Pro 11", webkit],
  ]) {
    const b = await engine.launch(
      engine === chromium
        ? {
            executablePath:
              process.env.CHROMIUM ||
              (existsSync("/usr/bin/chromium")
                ? "/usr/bin/chromium"
                : undefined),
          }
        : {},
    );
    try {
      const p = await b.newPage({
        ...devices[name],
        ...(width ? { viewport: { width, height: 900 } } : {}),
        reducedMotion: "reduce",
      });
      p.setDefaultTimeout(6500);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 150));
      });
      p.on("request", (r) => {
        if (r.url().startsWith("http") && !r.url().startsWith(local))
          errors.push(r.url());
      });
      const check = async (path) => {
        await p.evaluate(() => document.fonts.ready);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
        const canonical = await p
          .locator("[rel=canonical]")
          .getAttribute("href");
        assert.equal(canonical, root + path);
        assert(sitemap.includes("<loc>" + canonical + "</loc>"));
        assert.equal(
          JSON.parse(
            await p.locator('[type="application/ld+json"]').innerText(),
          ).url,
          canonical,
        );
        assert.equal(await p.locator("h1").count(), 1);
        const wa = new URL(
          await p.locator('a[href^="https://wa.me"]').getAttribute("href"),
        );
        assert.equal(wa.hostname, "wa.me");
        assert(wa.searchParams.get("text").endsWith(root));
      };
      await p.goto(local);
      await p.locator(".grid").waitFor();
      assert.equal(await p.locator(".demoTag").count(), 30);
      await check("");
      await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      if (process.env.SHOTS)
        await p.screenshot({ path: "/tmp/home20" + name + ".png" });
      await p.locator(".meet").click();
      await p.locator(".welcome").waitFor();
      await check("conheca.html");
      assert.equal(await p.locator("a[download]").count(), 5);
      if (process.env.SHOTS)
        await p.screenshot({
          path: "/tmp/landing20" + name + ".png",
          fullPage: true,
        });
      await p.emulateMedia({ colorScheme: "dark" });
      await check("conheca.html");
      await p.context().setOffline(true);
      await p.reload();
      await p.locator(".welcome").waitFor();
      await p.locator(".welcome a").click();
      await p.locator("section [name=goal]").waitFor();
      assert.deepEqual(errors, []);
      console.log(name, "OK");
    } finally {
      await b.close();
    }
  }
} finally {
  server.httpServer.close();
}
