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
    await go("");
    await button("Modo escuro");
    await page.reload();
    await el("html.dark").waitFor();
    await fit();
    await page.screenshot({ path: "/tmp/dark" + width + ".png" });
    await button("Modo claro");
    await click('[href="#mapa"]');
    await el(".citymap").waitFor();
    assert.equal(await el(".citymap button").count(), 15);
    assert.equal(
      (await el(".citymap button").allTextContents()).reduce(
        (n, s) => n + Number(s),
        0,
      ),
      30,
    );
    await click(".citymap button");
    await fit();
    assert.equal(await el("section article").count(), 2);
    await page.screenshot({ path: "/tmp/map" + width + ".png" });
    await go("");
    for (let j = 0; j < 4; j++) await el(".compare").nth(j).click();
    assert.equal(await el(".compare[aria-pressed=true]").count(), 3);
    await go("comparar");
    assert.equal(await el(".columns").first().locator("a").count(), 3);
    await fit();
    await click(".columns button");
    assert.equal(await el(".columns").first().locator("a").count(), 2);
    await button("Limpar comparação");
    await go("ideal");
    await el("[name=area]").selectOption("Moinhos de Vento");
    await el("[name=period]").selectOption("Manhã");
    await el("[name=budget]").selectOption("Até R$ 80");
    await button("Ver recomendações");
    await el(".match").first().waitFor();
    assert.match(await el(".match").first().innerText(), /Rafael Prado/);
    await button("Refazer questionário");
    await el("[name=period]").selectOption("Noite");
    await button("Ver recomendações");
    await page.getByText(/Nenhum perfil com vaga/).waitFor();
    await go("ajuda");
    await click("summary");
    await el("details[open]").waitFor();
    await click('a[href="#tutorial"]');
    await button("Obediência");
    await button("Continuar");
    await button("Favoritar exemplo");
    await button("Continuar");
    await button("Ver adestradores");
    await el(".grid").waitFor();
    assert.equal(await el(".grid article").count(), 10);
    await go("dicas");
    assert.equal(await el("section article").count(), 6);
    await click("section article button");
    await el(".grid").waitFor();
    assert.equal(
      await el(".chips button[aria-pressed=true]").innerText(),
      "Filhotes",
    );
    await button("Limpar filtros");
    await button("Filtros");
    await el("[name=experience]").selectOption("5 anos");
    await el("[name=order]").selectOption("Menor preço");
    await el("[name=period]").selectOption("Manhã");
    const data = await db();
    const date = data.pros[0].slots[0].slice(0, 10);
    await el("[name=date]").fill(date);
    await button("Aplicar filtros");
    const expected = data.pros
      .filter((t) => t.years >= 5)
      .sort((a, b) => a.services[0].price - b.services[0].price);
    assert.deepEqual(
      await el(".grid strong").allTextContents(),
      expected.map((t) => t.name),
    );
    await button("Limpar filtros");
    await go("planos");
    await page.getByText("Grátis", { exact: true }).waitFor();
    await page.getByText("R$ 20 por mês", { exact: true }).waitFor();
    await go("conta");
    await button("Restaurar dados de demonstração");
    await button("Cancelar");
    assert.equal((await db()).users[0].favorites.length, 2);
    await button("Restaurar dados de demonstração");
    await button("Confirmar restauração");
    await el(".grid").waitFor();
    assert.equal((await db()).users[0].favorites.length, 1);
    assert.equal((await db()).bookings.length, 3);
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
