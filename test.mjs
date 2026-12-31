import { fixture } from "./session-fixture.mjs";
import { chromium, webkit, devices } from "playwright";
import { preview } from "vite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const headers = Object.fromEntries(
  JSON.parse(readFileSync("vercel.json"))
    .headers.at(-1)
    .headers.map((h) => [h.key, h.value]),
);
const s = await preview({
  plugins: [fixture],
  preview: { port: 4184, host: "127.0.0.1", headers, strictPort: true },
});
const url = "http://127.0.0.1:4184/";
try {
  for (const device of process.env.DEVICE
    ? [process.env.DEVICE]
    : ["Pixel 7", "iPhone 14", "iPad Pro 11", "desktop", "compact"]) {
    const b = device.startsWith("i")
      ? await webkit.launch()
      : await chromium.launch({ executablePath: "/usr/bin/chromium" });
    try {
      const p = await b.newPage({
        ...(devices[device] || {
          viewport: { width: device === "compact" ? 320 : 1440, height: 900 },
        }),
        reducedMotion: "reduce",
      });
      p.setDefaultTimeout(12000);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      const el = (s) => p.locator(s),
        btn = (name) =>
          p.getByRole("button", { name, exact: true }).first().click();
      const nav = async (path) => {
        await p.evaluate((x) => (location.hash = x), path);
        await el('main[data-route="' + path + '"]').waitFor();
      };
      const db = () =>
        p.evaluate(() => JSON.parse(localStorage.getItem("auau.academia.v1")));
      await p.goto(url);
      await el(".hero").waitFor();
      await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      await p.screenshot({ path: "/tmp/home-" + device + ".png" });
      assert.equal(await db(), null);
      await nav("adestradores");
      await el(".empty").waitFor();
      await nav("academia");
      await btn("Cadastrar cão");
      assert.equal(await db(), null);
      const create = async (name) => {
        for (const [k, v] of Object.entries({
          name,
          age: "2",
          breed: "Sem raça definida (SRD)",
          goal: "Passeio com guia",
          behavior: "Puxar",
          learned: "Olhar",
        }))
          await el("[name=" + k + "]").fill(v);
        await el("[name=size]").selectOption("Médio");
        await el("[name=level]").selectOption("0");
        await btn("Cadastrar cão");
        await el(".mission").waitFor();
      };
      await create("Teste");
      assert.equal(await el(".week button").count(), 7);
      await btn("Ver missão");
      await el("#exercise3[open]").waitFor();
      for (const text of [
        "Ambiente pronto",
        "Prática realizada",
        "Concluir atividade",
      ])
        await btn(text);
      await btn("Registrar revisão");
      assert.equal((await db()).profiles[0].entries.length, 4);
      for (let i = 0; i < 5; i++) {
        await el("section>label select").selectOption(String(i));
        assert.equal(await el(".lesson").count(), 10);
        for (const a of await el(".lesson").all())
          assert((await a.locator("p").textContent()).length > 40);
      }
      await nav("caes");
      await create("Teste dois");
      assert.equal((await db()).profiles[1].entries.length, 0);
      await nav("editar/0");
      await el("[name=name]").fill("Treino");
      await btn("Salvar perfil do cão");
      await el(".mission").waitFor();
      await nav("diario/0");
      await el("[name=percent]").fill("70");
      await el("[name=note]").fill("Atenção");
      await btn("Registrar evolução");
      await nav("evolucao/0");
      assert.equal(await el(".medals details").count(), 30);
      await el(".meter").first().click();
      await el("article select").selectOption("5");
      for (const mode of ["Modo escuro", "Modo claro"]) {
        await btn(mode);
        for (const path of [
          "",
          "caes",
          "academia/0",
          "diario/0",
          "evolucao/0",
          "ajustes",
          "alertas",
          "adestradores",
          "dicas",
        ]) {
          await nav(path);
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth + 1,
            ),
            device + path,
          );
        }
      }
      await nav("ajustes");
      await btn("Verificar atualizações");
      await p.getByText(/mais recente/).waitFor();
      await p.context().setOffline(true);
      await p.reload({ waitUntil: "domcontentloaded" });
      await el(".hero,section h1").first().waitFor();
      await nav("academia/0");
      await el(".mission").waitFor();
      assert.equal((await db()).profiles[0].weekly, 5);
      assert.deepEqual(errors, []);
      console.log(device, "OK");
    } finally {
      await b.close();
    }
  }
} finally {
  s.httpServer.close();
}
