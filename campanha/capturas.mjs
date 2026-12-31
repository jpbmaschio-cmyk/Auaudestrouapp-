import { fixture } from "../session-fixture.mjs";
import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({
  plugins: [fixture],
  preview: { host: "127.0.0.1", port: 4353, strictPort: true },
});
const b = await chromium.launch({ executablePath: "/usr/bin/chromium" });
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  await p.goto("http://127.0.0.1:4353/#academia");
  const el = (s) => p.locator(s);
  async function snap(name) {
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: "public/campanha/" + name + ".png" });
  }
  await snap("perfil");
  for (const [key, value] of Object.entries({
    name: "Mel",
    age: "2",
    breed: "Sem raça definida (SRD)",
    goal: "Passear com a guia solta",
    learned: "Olhar",
    behavior: "Puxar a guia",
  }))
    await el("[name=" + key + "]").fill(value);
  await el("[name=size]").selectOption("Médio");
  await el("[name=level]").selectOption("0");
  await p.getByText("Cadastrar cão", { exact: true }).click();
  await el(".mission").waitFor();
  await el(".toast").waitFor({ state: "hidden" });
  await snap("plano");
  await p.getByText("Ver missão", { exact: true }).click();
  await el("#exercise3[open]").waitFor();
  await snap("missao");
  await p.evaluate(() => (location.hash = "evolucao/0"));
  await el(".medals").waitFor();
  await snap("evolucao");
} finally {
  await b.close();
  server.httpServer.close();
}
