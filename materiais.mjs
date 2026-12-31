import { chromium } from "playwright";
import QRCode from "qrcode";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const site = "https://auaudestrouapp.vercel.app/";
const folder = "public/divulgacao/";
const uri = (path, mime) =>
  "data:" + mime + ";base64," + readFileSync(path).toString("base64");
const qr = "public/qr-auaudestrou.png";
await QRCode.toFile(qr, site, {
  margin: 4,
  scale: 18,
  errorCorrectionLevel: "Q",
  color: { dark: "#064d40", light: "#ffffff" },
});
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
});
try {
  for (const [name, width, height] of [
    ["tutores", 1080, 1350],
    ["adestradores", 1080, 1350],
    ["story", 1080, 1920],
    ["compartilhar", 1200, 630],
  ]) {
    const wide = width > height,
      story = name === "story",
      pro = name === "adestradores";
    const page = await browser.newPage({ viewport: { width, height } });
    const title = pro
      ? "Mostre seu trabalho aos tutores."
      : wide
        ? "Adestramento canino<br>em Porto Alegre."
        : story
          ? "O que seu cão<br>vai aprender hoje?"
          : "Qual adestrador combina com seu cão?";
    const body = pro
      ? "Divulgue seus serviços sem comissão. Plano futuro de R$ 20 por mês."
      : wide
        ? "Compare perfis e simule uma aula."
        : "Compare perfis por bairro, preço e especialidade. Acesso gratuito para tutores.";
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Nunito;src:url(${uri("node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2", "font/woff2")})}
*{box-sizing:border-box}body{margin:0;background:${pro ? "#074e42" : "#ffebcd"};color:${pro ? "#fff6e2" : "#103d34"};font:700 ${wide ? 28 : 41}px Nunito}
main{position:relative;height:100vh;padding:${wide ? "40px 56px" : story ? "205px 76px" : "62px 70px"};overflow:hidden}
header,footer,.brand{display:flex;align-items:center}header{justify-content:space-between;font-size:${wide ? 22 : 30}px}
.brand{letter-spacing:-1.8px;font-weight:1000;font-size:${wide ? 31 : 43}px}.brand span{color:${pro ? "#ffb979" : "#cb511e"}}.brand img{width:1.55em;border-radius:22%;margin-right:.32em}
.badge{border:2px solid;border-radius:80px;padding:8px 20px;font-size:.85em}
h1{font-size:${wide ? 70 : story ? 102 : 92}px;font-weight:1000;letter-spacing:-.045em;line-height:1.03;margin:${wide ? 50 : story ? 110 : 66}px 0 26px}
p{margin:0;line-height:1.24;max-width:${wide ? "64%" : "97%"}}
.dog{position:absolute;width:${wide ? 550 : story ? 1180 : 870}px;bottom:${wide ? 0 : story ? 520 : 310}px;right:${wide ? -24 : story ? -50 : 75}px}
footer{position:absolute;left:0;bottom:0;width:${wide ? 650 : 1080}px;height:${wide ? 188 : story ? 520 : 310}px;background:${pro ? "#fff4dc" : "#006954"};color:${pro ? "#073b34" : "white"};border-top-right-radius:${wide ? 55 : 0}px;padding:${wide ? "20px 45px" : story ? "36px 58px 210px" : "25px 55px"};gap:${wide ? 22 : 36}px}
footer img{width:${wide ? 148 : 242}px;border-radius:18px}
footer b{font-size:${wide ? 28 : 44}px;font-weight:900}footer div{font-size:${wide ? 22 : 34}px;line-height:1.45}small{display:block;font-size:${wide ? 19 : 28}px;margin-top:.5em}
</style><main><header><div class="brand"><img src="${uri("public/cao-v2-192.png", "image/png")}">AUAU<span>DESTROU</span></div><div class="badge">PORTO ALEGRE • RS</div></header>
<h1>${title}</h1><p>${body}</p><img class="dog" src="${uri("public/dog.svg", "image/svg+xml")}">
<footer><img src="${uri(qr, "image/png")}"><div><b>Experimente a 2.0 BETA</b><br>auaudestrouapp.vercel.app<small>Perfis fictícios • Sem cobrança</small></div></footer></main>`);
    await page.evaluate(() => document.fonts.ready);
    assert(
      await page.evaluate(
        () =>
          document.querySelector("p").getBoundingClientRect().bottom <
            document.querySelector(".dog").getBoundingClientRect().top + 20 ||
          innerWidth === 1200,
      ),
      name,
    );
    await page.screenshot({ path: folder + name + ".png" });
    await page.close();
  }
} finally {
  await browser.close();
}
for (const path of [
  qr,
  ...["tutores", "adestradores", "story", "compartilhar"].map(
    (n) => folder + n + ".png",
  ),
]) {
  const { data, width, height } = PNG.sync.read(readFileSync(path));
  assert.equal(
    jsQR(new Uint8ClampedArray(data), width, height)?.data,
    site,
    path,
  );
  console.log(path, width, height, "QR OK");
}
