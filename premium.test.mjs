import { chromium, webkit, devices } from "playwright";
import { preview } from "vite";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
const step = +(process.env.STEP || 18);
const server = process.env.DEV
  ? null
  : await preview({
      preview: {
        host: "127.0.0.1",
        port: 4283,
        strictPort: true,
        headers: Object.fromEntries(
          JSON.parse(readFileSync("vercel.json", "utf8"))
            .headers.at(-1)
            .headers.map((h) => [h.key, h.value]),
        ),
      },
    });
const browser = process.env.WEBKIT
  ? await webkit.launch()
  : await chromium.launch({
      executablePath:
        process.env.CHROMIUM ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    });
try {
  const p = await browser.newPage({
    ...devices[process.env.DEVICE || "Pixel 7"],
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(15000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const el = (s) => p.locator(s);
  const btn = (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  const fill = (k, v) =>
    el("section [name=" + k + "]")
      .first()
      .fill(v);
  const nav = async (path) => {
    await p.evaluate((s) => (location.hash = s), path);
    await p.waitForFunction(
      (s) => document.querySelector("main")?.dataset.route === s,
      path,
    );
  };
  const db = () =>
    p.evaluate(() => JSON.parse(localStorage.getItem("auau.poa.beta1")));
  const dog = async () => (await db()).users[0].profiles[0];
  await p.goto(
    process.env.DEV ? "http://127.0.0.1:4299/" : "http://127.0.0.1:4283/",
  );
  await el(".grid").waitFor();
  if (!process.env.DEV)
    await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await p.evaluate(() => {
    const k = "auau.poa.beta1",
      d = JSON.parse(localStorage.getItem(k));
    for (const u of d.users) delete u.profiles;
    localStorage.setItem(k, JSON.stringify(d));
  });
  await p.reload({ waitUntil: "domcontentloaded" });
  await el(".grid").waitFor();
  if (!process.env.DEV)
    await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await nav("caes");
  await fill("name", "Tobias");
  await btn("Cadastrar cão");
  assert.equal((await db()).users[0].profiles.length, 2);
  await btn("Editar");
  await el("input[type=file]").first().setInputFiles("public/cao-v2-192.png");
  await el("img.dogpic").waitFor();
  await fill("name", "Pipa");
  await fill("age", "3");
  await fill("breed", "SRD");
  await fill("goal", "Passear com tranquilidade");
  await btn("Salvar perfil do cão");
  assert.equal((await db()).bookings[0].dog, "Pipa");
  assert((await dog()).photo.startsWith("data:image/jpeg"));
  console.log("11 OK");
  if (step < 12) returnTest();
  function returnTest() {
    assert.deepEqual(errors, []);
    throw new Error("finished");
  }
  await nav("diario/0");
  await fill("percent", "100");
  await fill("note", "Excelente resposta");
  await btn("Registrar evolução");
  await nav("evolucao/0");
  await el(".bars").waitFor();
  assert.equal(await el(".medals details").count(), 30);
  assert.equal(await el(".won").count(), 2);
  await el("section article select").first().selectOption("5");
  assert.equal((await dog()).weekly, 5);
  await el(".meter").nth(1).click();
  assert.equal(await el(".bars").count(), 0);
  console.log("12 OK");
  if (step < 13) returnTest();
  await nav("academia/0");
  const levels = el("section>label select");
  for (let j = 0; j < 5; j++) {
    await levels.selectOption(String(j));
    assert.equal(await el(".lesson").count(), 10);
    for (const box of await el(".lesson").all()) {
      await box.locator("summary").dispatchEvent("click");
      assert((await box.locator("p").innerText()).length > 60);
      if (j === 0)
        for (let s = 0; s < 3; s++)
          await box.locator("button").dispatchEvent("click");
    }
  }
  await nav("evolucao/0");
  assert.equal(await el(".certificate").count(), 1);
  assert.equal((await dog()).entries.filter((e) => e.stage === 3).length, 10);
  console.log("13 OK");
  if (step < 14) returnTest();
  await nav("proalunos");
  await el('[href="#proaluno/0/0"]').click();
  await fill("goal", "Atenção");
  await fill("action", "Recompensar com carinho");
  await btn("Criar plano");
  await btn("Concluir plano");
  assert((await dog()).plans[0].done);
  await fill("percent", "90");
  await fill("note", "Progresso");
  await btn("Registrar evolução");
  assert.equal((await dog()).entries[0].coach, 0);
  console.log("14 OK");
  if (step < 15) returnTest();
  await nav("central");
  await el("article")
    .filter({ hasText: "Recompensar com carinho" })
    .first()
    .waitFor();
  await el('[href="#agenda/0"]').first().click();
  await el("section article").first().waitFor();
  await nav("alertas");
  assert((await el("section").innerText()).includes("Evolução registrada"));
  console.log("15 OK");
  if (step < 16) returnTest();
  for (const dark of [true, false]) {
    await el(".mode").click();
    await p.waitForFunction(
      (v) => document.documentElement.classList.contains("dark") === v,
      dark,
    );
    for (const path of [
      "caes",
      "central",
      "academia/0",
      "evolucao/0",
      "diario/0",
      "proalunos",
      "proaluno/0/0",
    ]) {
      await nav(path);
      if (path.startsWith("academia")) await el(".lesson").first().waitFor();
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        path,
      );
    }
  }
  console.log("16 OK");
  if (step < 17) returnTest();
  await nav("caes");
  await fill("name", "Pípa");
  await btn("Cadastrar cão");
  await el(".dogform [role=alert]").waitFor();
  await fill("name", "teste@exemplo");
  await btn("Cadastrar cão");
  assert.equal((await db()).users[0].dogs.length, 2);
  if (!process.env.DEV) {
    await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await p.context().setOffline(true);
    await p.reload({ waitUntil: "domcontentloaded" });
    await el(".dogform").waitFor();
    await nav("academia/0");
    await el(".lesson").first().waitFor();
    assert.equal((await dog()).entries.length, 32);
  }
  console.log("17 OK");
  assert.deepEqual(errors, []);
} catch (e) {
  if (e.message !== "finished") throw e;
} finally {
  await browser.close();
  server?.httpServer.close();
}
