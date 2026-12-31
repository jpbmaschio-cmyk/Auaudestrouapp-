import { fixture } from "./session-fixture.mjs";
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
  plugins: [fixture],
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
  const b = await chromium.launch({ executablePath: "/usr/bin/chromium" });
  try {
    for (const width of [320, 820, 1440]) {
      const page = await b.newPage({ viewport: { width, height: 800 } });
      await page.goto(local + "conheca.html");
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await page.locator(".hero a").click();
      await page.locator(".dogform").waitFor();
      console.log(width, "apresentação OK");
    }
  } finally {
    await b.close();
  }
} finally {
  server.httpServer.close();
}
