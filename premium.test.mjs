import { sessionFixture } from "./session-fixture.mjs";
import { chromium, webkit, devices } from "playwright";
import { createServer } from "node:http";
import { readFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { build } from "vite";
import assert from "node:assert/strict";
const prior = await mkdtemp(tmpdir() + "/auau-");
await build({
  define: { "import.meta.env.VITE_APP_VERSION": '"anterior"' },
  build: { outDir: prior },
  logLevel: "error",
});
let dir = prior;
const server = createServer(async (req, res) => {
  if (req.url === "/api/access") return sessionFixture(req, res);
  const path = new URL(req.url, "http://localhost").pathname;
  try {
    const data = await readFile(dir + (path === "/" ? "/index.html" : path));
    res.setHeader(
      "Content-Type",
      {
        js: "application/javascript",
        css: "text/css",
        html: "text/html",
        json: "application/json",
        woff2: "font/woff2",
        svg: "image/svg+xml",
      }[path === "/" ? "html" : path.split(".").pop()] ||
        "application/octet-stream",
    );
    res.setHeader("Cache-Control", "no-store");
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
server.listen(4288, "127.0.0.1");
try {
  for (const device of ["Pixel 7", "iPhone 14", "iPad Pro 11"]) {
    dir = prior;
    const b = device.startsWith("i")
      ? await webkit.launch()
      : await chromium.launch({ executablePath: "/usr/bin/chromium" });
    try {
      const p = await b.newPage(devices[device]);
      p.setDefaultTimeout(17000);
      const original = JSON.stringify({
        users: [
          {
            dogs: ["Pipoca", "Perfil salvo"],
            profiles: [{}, { goal: "Passeio", weekly: 4 }],
          },
          { dogs: ["Chico"], profiles: [{ learned: "Sentar" }] },
          { dogs: ["Amora"] },
        ],
      });
      await p.addInitScript((raw) => {
        if (!localStorage.getItem("auau.poa.beta1"))
          localStorage.setItem("auau.poa.beta1", raw);
      }, original);
      await p.goto("http://127.0.0.1:4288/#ajustes");
      await p.getByText(/instalada · anterior/).waitFor();
      await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      await p.evaluate(() => (location.hash = "caes"));
      await p.locator(".dogform").waitFor();
      assert.deepEqual(
        await p.locator("article .portrait strong").allTextContents(),
        ["Perfil salvo", "Chico"],
      );
      await p.locator("[name=name]").fill("Salvo antes da atualização");
      for (const k of ["breed", "goal", "learned", "behavior"])
        await p.locator("[name=" + k + "]").fill("Exemplo");
      await p.locator("[name=age]").fill("3");
      await p.locator("[name=size]").selectOption("Pequeno");
      await p.locator("[name=level]").selectOption("1");
      await p.getByRole("button", { name: "Cadastrar cão" }).click();
      await p.locator(".mission").waitFor();
      const priorData = await p.evaluate(() =>
        localStorage.getItem("auau.academia.v1"),
      );
      assert(priorData);
      await p.evaluate(() => (location.hash = "ajustes"));
      await p.getByText(/instalada · anterior/).waitFor();
      dir = "dist";
      if (device === "Pixel 7")
        await p.getByText("Verificar atualizações").click();
      else
        await p.evaluate(() =>
          document.dispatchEvent(new Event("visibilitychange")),
        );
      await p
        .getByRole("button", { name: "Atualizar agora", exact: true })
        .click();
      await p.getByText(/instalada · 3.2.1/).waitFor();
      assert.equal(
        await p.evaluate(() => localStorage.getItem("auau.poa.beta1")),
        original,
      );
      await p.evaluate(() => (location.hash = "caes"));
      await p.locator(".dogform").waitFor();
      assert.equal(await p.locator("article .portrait strong").count(), 3);
      assert.equal(
        await p.evaluate(() => localStorage.getItem("auau.academia.v1")),
        priorData,
      );
      console.log(device, "migração e atualização OK");
    } finally {
      await b.close();
    }
  }
} finally {
  server.close();
}
