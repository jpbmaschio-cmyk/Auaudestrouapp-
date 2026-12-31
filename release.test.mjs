import { fixture } from "./session-fixture.mjs";
import { chromium, webkit, devices } from "playwright";
import { preview } from "vite";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
const port = Number(process.env.TEST_PORT || 4193);
const origin = "http://127.0.0.1:" + port + "/";
const headers = Object.fromEntries(
  JSON.parse(readFileSync("vercel.json"))
    .headers.at(-1)
    .headers.map((h) => [h.key, h.value]),
);
const server = await preview({
  plugins: [fixture],
  preview: { port, host: "127.0.0.1", headers, strictPort: true },
});
const options = {
  executablePath:
    process.env.CHROMIUM ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
};
try {
  if (!process.env.DEVICE || process.env.DEVICE === "pwa") {
    const context = await chromium.launchPersistentContext("", options);
    try {
      const p = context.pages()[0] || (await context.newPage());
      await p.goto(origin);
      await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      const pageCDP = await context.newCDPSession(p);
      const cdp = await context.browser().newBrowserCDPSession();
      assert.deepEqual(
        (await pageCDP.send("Page.getInstallabilityErrors"))
          .installabilityErrors,
        [],
      );
      await cdp.send("PWA.install", {
        manifestId: origin,
        installUrlOrBundleUrl: origin,
      });
      try {
        await cdp.send("PWA.changeAppUserSettings", {
          manifestId: origin,
          displayMode: "standalone",
        });
        const result = await cdp.send("PWA.launch", { manifestId: origin });
        assert(result.targetId);
        await p.waitForTimeout(1200);
        const app = context
          .pages()
          .find((t) => t !== p && t.url().startsWith(origin));
        assert(app);
        await app.locator(".hero").waitFor();
        assert(
          await app.evaluate(
            () => matchMedia("(display-mode: standalone)").matches,
          ),
        );
        console.log("PWA instalada, aberta em modo independente");
      } finally {
        await cdp.send("PWA.uninstall", { manifestId: origin });
      }
    } finally {
      await context.close();
    }
  }
} finally {
  server.httpServer.close();
}
