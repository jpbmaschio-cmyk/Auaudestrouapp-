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
  preview: { port, host: "127.0.0.1", headers, strictPort: true },
});
const options = {
  executablePath:
    process.env.CHROMIUM ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
};
const scenarios = [
  ["desktop", chromium],
  ["Pixel 7", chromium],
  ["iPhone 14", webkit],
  ["iPad Pro 11", webkit],
];
const routes = [
  "",
  "favoritos",
  "agenda",
  "pro",
  "conta",
  "registro",
  "caes",
  "ajustes",
  "alertas",
  "mensagens",
  "perfil/0",
  "chat/0",
  "proregistro",
  "proeditar",
  "proservicos",
  "proplano",
  "procal",
  "proagenda",
  "proclientes",
  "prochat/0",
  "admin",
  "adminusers",
  "adminpros",
  "adminreviews",
  "adminreports",
  "adminagenda",
  "adminreceitas",
  "anunciar",
  "planos",
  "assinatura",
  "suporte",
  "legal",
  "tutorial",
  "dicas",
  "ideal",
  "comparar",
  "mapa",
  "ajuda",
];
try {
  for (const [device, engine] of scenarios) {
    if (process.env.DEVICE && device !== process.env.DEVICE) continue;
    const b = await engine.launch(engine === chromium ? options : {});
    try {
      const p = await b.newPage({
        ...devices[device],
        locale: "pt-BR",
        reducedMotion: "reduce",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 200));
      });
      p.setDefaultTimeout(7000);
      const el = (s) => p.locator(s);
      const click = async (s) => {
        const node = el(s).first();
        const target = await node.getAttribute("href");
        await node.click();
        if (target?.startsWith("#"))
          await p.waitForFunction(
            (h) => document.querySelector("main")?.dataset.route === h,
            target.slice(1),
          );
      };
      const btn = (name) =>
        p.getByRole("button", { name, exact: true }).first().click();
      const nav = async (path) => {
        await p.evaluate((path) => (location.hash = path), path);
        await p.waitForFunction(
          (path) =>
            location.hash.slice(1) === path &&
            document.querySelector("main")?.dataset.route === path,
          path,
        );
      };
      const fit = async () => {
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          device + " " + p.url(),
        );
      };
      await p.goto(origin);
      await el(".grid").waitFor();
      await p.evaluate(() => document.fonts.ready);
      console.log(
        device,
        b.version(),
        "load(ms)",
        await p.evaluate(() =>
          Math.round(
            performance.getEntriesByType("navigation")[0].loadEventEnd,
          ),
        ),
      );
      assert.equal(await el(".grid article").count(), 30);
      await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      for (const mode of ["light", "dark"]) {
        if (mode === "dark") await btn("Modo escuro");
        for (const route of routes) {
          await nav(route);
          await fit();
          assert.equal(
            await el("main").getByText("Página não encontrada").count(),
            0,
          );
          if (
            ["planos", "anunciar", "adminreceitas"].includes(route) &&
            process.env.SHOTS
          )
            await p.screenshot({
              path: "/tmp/" + device + route + mode + ".png",
            });
        }
      }
      console.log(device, routes.length, "rotas x 2 temas");
      await nav("pro");
      await click('[href="#anunciar"]');
      await click('section [href="#planos"]');
      await click('section [href="#assinatura"]');
      assert.equal(await el("details").count(), 6);
      for (const s of await el("summary").all()) {
        await s.click();
        await s.click();
      }
      await click('section [href="#suporte"]');
      for (let i = 0; i < 5; i++) {
        await el("section select").selectOption(String(i));
        await click("section article a");
        await nav("suporte");
      }
      await nav("admin");
      await click('[href="#adminreceitas"]');
      const annual = async () =>
        (await el(".ledger strong").innerText()).replace(/\s/g, "");
      assert.equal(await annual(), "R$7.200,00");
      assert.equal(await el("tbody tr").count(), 12);
      const inputs = el(".scenario input");
      await inputs.first().fill("10");
      await inputs.last().fill("2");
      assert.equal(await annual(), "R$5.040,00");
      await inputs.last().fill("-3");
      assert.equal(await annual(), "R$440,00");
      await inputs.first().fill("-1");
      await el("[role=alert]").waitFor();
      await btn("Usar base atual");
      assert.equal(await annual(), "R$7.200,00");
      await nav("proplano");
      await btn("Pausar assinatura");
      await nav("adminreceitas");
      assert.equal(await annual(), "R$6.960,00");
      await nav("adminpros");
      await btn("Pausar plano");
      await nav("adminreceitas");
      assert.equal(await annual(), "R$6.720,00");
      await nav("proplano");
      await btn("Ativar assinatura");
      await nav("adminpros");
      await btn("Ativar plano");
      await nav("adminreports");
      await btn("Resolver");
      await btn("Reabrir");
      await nav("caes");
      await btn("Remover");
      await el("[name=name]").fill("Pipoca");
      await btn("Cadastrar cão");
      await nav("pro");
      await el("section select").selectOption("1");
      await click('[href="#perfil/1/pro"]');
      await click("section > a:first-child");
      assert.equal(new URL(p.url()).hash, "#pro");
      await nav("");
      await btn("Filtros");
      await btn("Fechar");
      await click(".brand");
      await click(".bell");
      await click('nav a[href="#favoritos"]');
      await click(".heart");
      await click('nav a[href="#agenda"]');
      await click('nav a[href="#pro"]');
      await click('nav a[href="#conta"]');
      await click('nav a[href="#"]');
      await nav("tutorial");
      await btn("Passeio");
      await btn("Continuar");
      await btn("Anterior");
      await click('section a[href="#"]:last-child');
      await nav("mapa");
      for (const marker of await el(".citymap button").all())
        await marker.click();
      await el("section select").selectOption("");
      await nav("");
      await el("input[type=search]").fill("Teste sem resultado");
      await nav("mapa");
      await btn("Limpar filtros da busca");
      await nav("perfil/0");
      await el("section [name=dog]").waitFor();
      await btn("Solicitar agendamento");
      await el("section article").first().waitFor();
      await nav("caes");
      await btn("Remover");
      await el(".toast")
        .getByText(/Cancele/)
        .waitFor();
      await nav("adminagenda");
      await btn("Confirmar");
      await btn("Concluir");
      await nav("legal");
      await p.context().setOffline(true);
      await p.reload({ waitUntil: "domcontentloaded" });
      await el("section h2").first().waitFor();
      await nav("anunciar");
      await fit();
      assert.deepEqual(errors, []);
      console.log(device, "fluxos OK, offline OK");
    } finally {
      await b.close();
    }
  }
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
        await app.locator(".grid").waitFor();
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
