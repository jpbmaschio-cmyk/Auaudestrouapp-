import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4191, strictPort: true },
});
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
});
try {
  for (const width of [390, 820, 1440, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.setDefaultTimeout(3500);
    const el = (s) => page.locator(s);
    const click = (s) => el(s).first().click();
    const button = (name) =>
      page.getByRole("button", { name, exact: true }).first().click();
    const fill = (name, value) =>
      el('section [name="' + name + '"]').fill(value);
    const go = async (hash) => {
      await page.goto("http://127.0.0.1:4191/#" + hash);
      await page.waitForFunction((h) => location.hash.slice(1) === h, hash);
      await page.waitForTimeout(55);
    };
    const db = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem("auau.poa.beta1")));
    const fit = async () =>
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        page.url(),
      );
    await go("");
    await el(".grid").waitFor();
    assert.equal(await el(".grid article").count(), 30);
    await fit();
    await page.screenshot({ path: "/tmp/beta" + width + ".png" });
    for (const [q, n] of [
      ["petropolis", 2],
      ["rafael", 1],
      ["obediencia", 10],
      ["aaaaa", 0],
      ["", 30],
    ]) {
      await el("input[type=search]").fill(q);
      assert.equal(await el(".grid article").count(), n);
    }
    await button("Filtros");
    for (const [k, v] of Object.entries({
      bairro: "Moinhos de Vento",
      nota: "5",
      preco: "Até R$ 80",
      tag: "Filhotes",
    }))
      await el("dialog [name=" + k + "]").selectOption(v);
    await button("Aplicar filtros");
    assert.equal(await el(".grid article").count(), 1);
    await click(".heart");
    await click(".grid .view");
    await button("Solicitar agendamento");
    await el("section article").first().waitFor();
    assert.equal((await db()).bookings.length, 4);
    await button("Cancelar");
    assert.equal((await db()).bookings[0].status, "Cancelada");
    await go("favoritos");
    assert.equal(await el(".grid article").count(), 2);
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await page.context().setOffline(true);
    await page.reload();
    await el(".grid").waitFor();
    assert.equal(await el(".grid article").count(), 2);
    await page.context().setOffline(false);
    if (width === 390) {
      await go("agenda");
      await fill("text", "Aula excelente");
      await button("Publicar avaliação");
      await go("adminreviews");
      await button("Ocultar");
      assert.equal((await db()).reviews[0].visible, false);
      await button("Mostrar");
      await go("perfil/0");
      await fill("text", "Conferir dados");
      await button("Enviar denúncia");
      await go("adminreports");
      await button("Resolver");
      assert.equal((await db()).reports[0].done, true);
      await go("chat/0");
      await fill("text", "Olá");
      await button("Enviar");
      await go("prochat/0");
      await fill("text", "Tudo bem?");
      await button("Enviar");
      assert.equal((await db()).messages.length, 6);
      await go("alertas");
      await button("Marcar todas como lidas");
      assert((await db()).alerts.every((a) => a.read));
      await go("conta");
      await button("Sair");
      await button("Entrar");
      await go("registro");
      await fill("name", "Tutor teste");
      await button("Cadastrar tutor");
      await fill("name", "Max");
      await button("Cadastrar cão");
      await go("ajustes");
      await fill("name", "Tutor novo");
      await button("Salvar conta");
      assert.equal((await db()).users[3].name, "Tutor novo");
      await go("perfil/0");
      await button("Solicitar agendamento");
      await go("proagenda");
      await button("Confirmar");
      await button("Concluir");
      assert.equal((await db()).bookings[0].status, "Concluída");
      await go("proclientes");
      await fill("name", "Teste");
      await fill("dog", "Nina");
      await button("Adicionar contato");
      await button("Remover contato");
      await go("proregistro");
      await fill("name", "Profissional de teste");
      await fill("years", "4");
      await fill("bio", "Aulas individuais");
      await click("fieldset input");
      await fill("service", "Aula");
      await fill("price", "90");
      await button("Registrar interesse");
      await go("adminpros");
      await button("Aprovar");
      await button("Ativar plano");
      await button("Desativar");
      await button("Ativar");
      assert((await db()).pros[30].approved);
      await go("proplano");
      await button("Pausar assinatura");
      await button("Ativar assinatura");
      await go("proeditar");
      await fill("bio", "Reforço positivo");
      await button("Salvar perfil");
      await go("proservicos");
      await fill("title", "Passeio");
      await fill("price", "50");
      await button("Salvar serviço");
      assert.equal((await db()).pros[30].services.length, 2);
      await button("Excluir serviço");
      await go("procal");
      await fill("date", "2039-01-01");
      await fill("time", "13:30");
      await button("Adicionar horário");
      await button("Remover horário");
      await go("adminusers");
      await button("Desativar");
      await button("Ativar");
      await go("adminagenda");
      await button("Cancelar");
      for (const path of [
        "admin",
        "adminpros",
        "pro",
        "procal",
        "proregistro",
        "conta",
        "legal",
        "agenda",
        "mensagens",
        "perfil/0",
        "proclientes",
        "proservicos",
        "proeditar",
        "proplano",
        "adminagenda",
        "adminreports",
        "adminreviews",
        "caes",
      ]) {
        await go(path);
        await fit();
      }
    }
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
