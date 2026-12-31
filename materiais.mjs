import { chromium } from "playwright";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import {
  posts,
  stories,
  banners,
  prints,
  slogan,
  url,
  title,
  messages,
  slides,
} from "./campanha/copy.mjs";
import { days, videos } from "./campanha/agenda.mjs";
import { execFileSync } from "node:child_process";
const dir = "public/kit/";
const data = (file, type) =>
  "data:" + type + ";base64," + readFileSync(file).toString("base64");
const img = (id) =>
  data(
    "public/" +
      ({
        foto: "campanha/cao.webp",
        dog: "dog.svg",
        qr: "qr-auaudestrou.png",
        icon: "cao-v2-192.png",
      }[id] || "campanha/" + id + ".png"),
    id === "foto" ? "image/webp" : id === "dog" ? "image/svg+xml" : "image/png",
  );
const browser = await chromium.launch({ executablePath: "/usr/bin/chromium" });
const page = await browser.newPage();
const font = data(
  "node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2",
  "font/woff2",
);
const base = `@font-face{font-family:Nunito;src:url(${font})}*{box-sizing:border-box}body{margin:0;font:500 20px/1.38 Nunito;color:#103f36;background:#fffdf9}h1,h2,p{margin:0}h1{font-weight:1000;line-height:1.01;letter-spacing:-.045em;text-wrap:balance}b{font-weight:950}.brand{display:flex;align-items:center;font-weight:1000;letter-spacing:-.04em;line-height:1}.brand img{height:1.8em;margin-right:.4em;border-radius:24%}.brand span{color:#df641f}.brand small{font-size:.48em;letter-spacing:.06em;margin-left:1em;border:1px solid;border-radius:2em;padding:.35em .65em}footer{display:flex;align-items:center;gap:1em}footer img{width:5.5em;border-radius:10%}footer b{display:block;font-size:1.25em}footer div{font-size:.94em}small{font-weight:900;letter-spacing:.1em}a{color:inherit}`;
const brand =
  '<div class="brand"><img src="' +
  img("icon") +
  '">AUAU<span>DESTROU</span><small>BETA</small></div>';
const qr =
  '<footer><img src="' +
  img("qr") +
  '"><div><b>Abra a Academia Auau</b>auaudestrouapp.vercel.app</div></footer>';
const render = async (css, html) => {
  await page.setContent(
    "<!doctype html><meta charset=utf-8><style>" +
      base +
      css +
      "</style>" +
      html,
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((x) => x.decode()));
  });
};
async function pdf(file, w, h) {
  await page.pdf({
    path: dir + file + ".pdf",
    width: w,
    height: h,
    printBackground: true,
    preferCSSPageSize: true,
  });
}
const label = (n) => String(n).padStart(2, "0");
const count = {};
async function art(type, item, w, h, print = false) {
  const n = (count[type] = (count[type] || 0) + 1),
    id = type + "-" + label(n);
  const [heading, body, , asset] = item,
    wide = w > h,
    card = type === "cartao",
    story = type === "story",
    photo = asset === "foto",
    dog = asset === "dog";
  const dark = !photo && (n % 2 === 0 || dog),
    bg = photo ? "#ffe5bf" : dark ? "#064f40" : "#dff4eb";
  const width = print ? 1080 : w,
    height = Math.round((width * h) / w),
    unit = width / 1080;
  const f = (wide ? (card ? 64 : 53) : 81) * unit;
  await page.setViewportSize({ width, height });
  await render(
    `@page{margin:0;size:${w}mm ${h}mm}body{background:${bg};color:${dark ? "#fff9ec" : "#103f36"}}main{isolation:isolate;position:relative;width:1080px;height:${height / unit}px;overflow:hidden;padding:${story ? 238 : wide ? 45 : 70}px 66px;transform-origin:top left;transform:scale(${unit})}
.brand{font-size:${wide ? 28 : 38}px}.brand span{color:${dark ? "#ffae6d" : "#d2591c"}}h1{font-size:${f / unit}px;max-width:${wide ? "45%" : "99%"};margin-top:${wide ? 34 : 60}px}p{margin-top:${wide ? 17 : 24}px;font-size:${wide ? 24 : 39}px;width:${wide ? "44%" : "88%"};font-weight:700;line-height:1.21}
.art{z-index:-1;position:absolute;object-fit:contain;right:0;bottom:0}
${photo ? `.art{height:${wide ? "100%" : "57%"};max-width:100%;object-fit:cover;object-position:right;mask-image:linear-gradient(${wide ? "90deg" : "180deg"},transparent,#000 19%)}` : dog ? `.art{width:${wide ? "56%" : "100%"};bottom:${wide ? "0" : "6%"}}` : `.art{width:${wide ? "31%" : "48%"};right:${wide ? "9%" : "6%"};bottom:${wide ? "-29%" : "-21%"};border:11px solid #103c33;border-radius:62px;box-shadow:0 24px 64px #03291c44;transform:rotate(6deg)}`}
footer{position:absolute;bottom:${wide ? 38 : story ? 260 : 64}px;left:60px;font-size:${wide ? 20 : 27}px;background:${dark ? "#fff9ed" : "#fffdf8"};color:#103f36;border-radius:26px;padding:.6em .9em .6em .5em;gap:.5em}
footer img{width:${wide ? (card ? 10 : 5.3) : 5.8}em}footer b{font-size:1.03em}footer div{font-size:.91em}
${!wide && story ? ".art{bottom:6%;max-height:49%}" : ""}
${!wide && !photo && !dog ? "p{width:93%}" : ""}
@media print{main{transform:none;zoom:${(w * 96) / 25.4 / 1080};height:${Math.floor((h / w) * 1080) - 3}px}body{width:${w}mm;overflow:hidden}}`,
    `<main>${brand}<h1>${heading}</h1><p>${body}</p><img class="art" src="${img(asset)}">${qr}</main>`,
  );
  await page.evaluate(
    ({ wide, photo, dog }) => {
      const headline = document.querySelector("h1"),
        rect = (s) => document.querySelector(s).getBoundingClientRect();
      const limit = () =>
        wide
          ? rect("footer").top - 12
          : Math.max(rect(".art").top + (photo ? 45 : 0), innerHeight * 0.42);
      while (
        rect("p").bottom > limit() &&
        parseFloat(getComputedStyle(headline).fontSize) > 32
      )
        headline.style.fontSize =
          parseFloat(getComputedStyle(headline).fontSize) - 2 + "px";
    },
    { wide, photo, dog },
  );
  if (print) await pdf(id, w + "mm", h + "mm");
  else await page.screenshot({ path: dir + id + ".png" });
  console.log(id);
}
try {
  for (const row of posts) await art("post", row, 1080, 1350);
  for (const row of stories) await art("story", row, 1080, 1920);
  for (const row of banners) await art("banner", row, 1200, 630);
  for (const [type, w, h, row] of prints) await art(type, row, w, h, true);
  for (const [name, src] of Object.entries({
    compartilhar: "banner-01",
    story: "story-01",
    tutores: "post-01",
    adestradores: "post-09",
  }))
    copyFileSync(dir + src + ".png", "public/divulgacao/" + name + ".png");
  const notes = [
    ...posts.map(
      (a, i) =>
        "Post " +
        label(i + 1) +
        " • " +
        a[0] +
        "\n" +
        a[2] +
        "\n#AcademiaAuau #PortoAlegre #ReforçoPositivo",
    ),
    ...stories.map(
      (a, i) =>
        "Story " +
        label(i + 1) +
        " • " +
        a[2] +
        "\n" +
        (i === 4 ? url + "kit/adestradores.pdf" : url + "#academia"),
    ),
    ...messages.map((a) => a.join("\n")),
  ].join("\n\n");
  writeFileSync(dir + "legendas.txt", notes);
  writeFileSync("LEGENDAS.txt", notes);
  await documents();
} finally {
  await browser.close();
}

async function documents() {
  const para = (head, body) => "<h2>" + head + "</h2><p>" + body + "</p>";
  const list = (a) => a.map(([k, v]) => para(k, v)).join("");
  async function doc(id, label, parts) {
    await page.setViewportSize({ width: 794, height: 1123 });
    const html = parts
      .map(
        ([t, body], i) =>
          `<main>${brand}<small>${label} &nbsp; / &nbsp; ${i + 1} DE ${parts.length}</small><h1>${t}</h1><article>${body}</article><footer>Porto Alegre e região metropolitana &nbsp; · &nbsp; <a href="${url}">auaudestrouapp.vercel.app</a></footer></main>`,
      )
      .join("");
    await render(
      `@page{size:A4;margin:0}main{break-after:page;width:210mm;height:296mm;position:relative;padding:17mm 17mm 18mm;border-top:10px solid #006954}main:last-child{break-after:auto}.brand{font-size:23px;margin-bottom:43px}small{color:#006954;font-size:13px}h1{font-size:44px;margin:15px 0 31px;max-width:640px}h2{font-size:22px;line-height:1.2;margin:23px 0 6px}p{font-size:18px;line-height:1.46}footer{font-size:15px;position:absolute;bottom:13mm;border-top:1px solid #b5d1c3;width:176mm;padding-top:14px}aside{padding:20px 23px;background:#e1f4ea;border-radius:15px;margin-top:24px}section{display:flex;align-items:center;gap:22px;margin-top:24px}section img{width:144px}section p{font-size:16px}li{margin:0 0 16px;padding-left:8px;font-size:18px}li::marker{color:#006954;font-weight:950}.swatch{display:flex;font-size:14px;font-weight:bold;gap:4px}.swatch div{width:25%;padding:18px 9px;border-radius:9px}strong{font-weight:900}`,
      html,
    );
    for (const m of await page.locator("main").all()) {
      await m.evaluate((el) => {
        const box = el.querySelector("article"),
          bottom = el.querySelector("footer").getBoundingClientRect().top - 18;
        let size = 18;
        while (box.getBoundingClientRect().bottom > bottom && size > 15) {
          size -= 0.5;
          box
            .querySelectorAll("p,li")
            .forEach((p) => (p.style.fontSize = size + "px"));
        }
        if (box.getBoundingClientRect().bottom > bottom)
          throw Error(
            el.querySelector("h1").textContent + " • conteúdo excede página",
          );
      });
    }
    await pdf(id, "210mm", "297mm");
    console.log(id);
  }
  await doc("manual", "MANUAL DE IDENTIDADE VISUAL", [
    [
      slogan,
      `<p>O AUAUDESTROU acompanha o treino cotidiano de cães e tutores. A comunicação valoriza pequenos avanços observáveis e o direito de parar.</p>${para("Assinatura", "Use o ícone original à esquerda da marca AUAUDESTROU em Nunito 1000. Mantenha a primeira parte verde e DESTROU em laranja. Identifique a versão BETA ao lado ou em linha separada.")}<aside>${brand}</aside>${para("Área de proteção", "Deixe livre ao redor da marca pelo menos metade da altura do ícone. Mantenha o ícone acima de 32 px no digital ou 9 mm no impresso. Nunca estique, recorte, redesenhe ou aplique sombras à marca.")}${para("Imagens", "Use o cão caramelo com lenço verde para convites e a ilustração original para dicas. Preserve as orelhas e os olhos na área segura. Em demonstrações, use capturas reais e identifique dados de exemplo.")}`,
    ],
    [
      "Cores, letras e composição",
      `<div class="swatch">${["006954", "123E34", "FF EBCD".replace(" ", ""), "ED7338", "DFF4EB"].map((c, i) => '<div style="background:#' + c + ";color:" + (i < 2 ? "white" : "#123e34") + '">#' + c + "</div>").join("")}</div>` +
        list([
          [
            "Paleta",
            "Use verde para ações, pinho para texto, creme para fundos, laranja para pequenos destaques e menta para exemplos. Prefira texto branco sobre o verde. Evite texto pequeno em laranja.",
          ],
          [
            "Tipografia",
            "Nunito Variable, pesos 1000 para títulos, 800 para chamadas e 500 para leitura. No site, use no mínimo 16 px no corpo. Na impressão, prefira 11 pt ou mais. Em apresentações sem Nunito, use Arial.",
          ],
          [
            "Peças digitais",
            "Feed em 1080 × 1350 px, stories em 1080 × 1920 px e banners em 1200 × 630 px. Reserve cerca de 6% nas laterais e 250 px nas extremidades dos stories para controles. Use frases curtas e texto alternativo.",
          ],
          [
            "Tom de voz",
            "Fale com o tutor de forma simples. Diga “convide seu cão” e “respeite a pausa”. Não prometa resultados, atendimento disponível ou aprovação de profissionais.",
          ],
          [
            "Impressão",
            "Cartazes A4, panfletos A5 e cartões de 90 × 50 mm. Preserve a margem branca do QR Code. Faça uma prova em tamanho real antes de imprimir em volume.",
          ],
        ]),
    ],
  ]);
  await doc("plano-30-dias", "CAMPANHA DE LANÇAMENTO", [
    [
      title,
      list([
        [
          "Foco local",
          "Comece em Porto Alegre e amplie para Canoas, Gravataí e Viamão. Priorize tutores interessados em reforço positivo e profissionais que já orientam práticas em casa.",
        ],
        [
          "Metas propostas para 30 dias",
          "Buscar 100 cliques no link da bio, 30 salvamentos, cinco conversas com adestradores e duas avaliações de proposta por estabelecimentos. São objetivos de teste. Não correspondem a resultados ou usuários únicos.",
        ],
        [
          "Tutores",
          "Fixe o link oficial na bio. Mostre uma ação por vídeo, do perfil à missão. Compare os cliques das duas chamadas mais usadas e repita a mais clara.",
        ],
        [
          "Profissionais e parceiros",
          "O responsável adulto pede autorização antes de enviar a apresentação. Ofereça um piloto de 14 dias com QR Code a pet shops e clínicas. Registre apenas totais de respostas e aceite.",
        ],
        [
          "Como medir",
          "A cada sete dias, consulte métricas agregadas já disponíveis nas redes. Anote alcance, salvamentos e cliques por peça. Se um dado não estiver disponível, registre “não medido”. Não estime instalações a partir de cliques.",
        ],
      ]),
    ],
    ...[0, 10, 20].map((k, i) => [
      ["Apresentar e ensinar", "Criar uma rotina", "Convidar e avaliar"][i],
      '<ol start="' +
        (k + 1) +
        '">' +
        days
          .slice(k, k + 10)
          .map((d) => "<li>" + d + "</li>")
          .join("") +
        "</ol>",
    ]),
    [
      "Checklist do responsável adulto",
      list([
        [
          "Antes de publicar",
          "□ Definir a data do dia 1 e os canais oficiais.\n<br>□ Revisar marca, consentimentos, direitos e autorização de cada local.<br>□ Abrir o link, testar o QR impresso e verificar a BETA em celular.<br>□ Conferir legenda, texto alternativo e área segura dos stories.",
        ],
        [
          "Durante a campanha",
          "□ Agendar manualmente apenas ações aprovadas.<br>□ Respeitar regras dos grupos e não enviar mensagens em massa.<br>□ Não sugerir parcerias fechadas nem pedir dados de clientes.<br>□ Revisar dúvidas e atualizar respostas sobre cadastros.",
        ],
        [
          "No dia 30",
          "□ Somar apenas métricas comparáveis de cada canal.<br>□ Separar metas atingidas, pendentes e não mensuráveis.<br>□ Pedir avaliação dos pilotos autorizados e retirar peças vencidas.<br>□ Escolher duas pautas para repetir e uma para reformular.",
        ],
      ]) +
        "<aside>Somente divulgação orgânica. Publicações, contatos e acordos ficam a cargo do responsável adulto.</aside>",
    ],
  ]);
  await doc(
    "roteiros",
    "ROTEIROS DE VÍDEO",
    videos.map(([name, ...shots], i) => [
      name,
      shots
        .map((s) =>
          para(
            ...[s.slice(0, s.indexOf(" • ")), s.slice(s.indexOf(" • ") + 3)],
          ),
        )
        .join("") +
        "<aside><b>Direção</b><p>" +
        (i === 5
          ? "Grave em 16:9 e preserve o centro para adaptar a 9:16."
          : "Grave em 9:16, com legendas e margens para os controles da rede.") +
        " Use voz original e som ambiente. Mantenha a identificação BETA e o endereço oficial no encerramento. Não force o cão a repetir uma ação nem exponha pessoas ou dados sem autorização.</p></aside>",
    ]),
  );
  for (const clinic of [false, true])
    await doc(
      clinic ? "clinicas" : "pet-shops",
      "PROPOSTA DE PARCERIA • EM AVALIAÇÃO",
      [
        [
          clinic
            ? "Educação e bem-estar na sala de espera"
            : "Uma rotina de treino para levar para casa",
          list([
            [
              "Convite",
              clinic
                ? "Convidamos a direção da clínica a avaliar um piloto de 14 dias com orientações sobre pausas e sinais de desconforto durante o treino."
                : "Convidamos a gestão da loja a avaliar por 14 dias uma demonstração gratuita da Academia Auau junto ao balcão de acessórios.",
            ],
            [
              "O que oferecemos",
              clinic
                ? "Cartaz 03 e uma explicação breve sobre reforço positivo. A equipe clínica pode revisar o texto e pedir ajustes antes da exposição."
                : "Cartaz 02, panfleto 02 e um QR Code para mostrar como apresentar um peitoral com calma. O tutor pode acessar o material sem comprar produtos.",
            ],
            [
              "Como participar",
              clinic
                ? "A direção aprova a peça e escolhe o local. A equipe pode apontar o QR a tutores interessados. Dúvidas sobre dor ou saúde devem ser encaminhadas ao veterinário."
                : "A equipe escolhe onde colocar a peça. Quando houver interesse, mostre o QR e convide o tutor a explorar a missão. Não é preciso fazer cadastro na loja.",
            ],
            [
              "Como avaliar",
              "Ao final, compare o total de pedidos de informação com as dúvidas mais comuns. Sem nomes, prontuários ou dados de clientes. Qualquer parte pode encerrar o teste.",
            ],
            [
              "Próximo passo",
              "Responda ao responsável adulto que enviou a proposta para combinar uma revisão de 15 minutos. A exposição e o uso de marcas dependem de autorização prévia.",
            ],
          ]) +
            '<section><img src="' +
            img("qr") +
            '"><p>Acesso gratuito à BETA. Nenhuma parceria está presumida. O conteúdo é educativo e não substitui avaliação profissional.</p></section>',
        ],
      ],
    );
  await render(
    `@page{size:1280px 720px;margin:0}main{position:relative;width:1280px;height:719px;break-after:page;padding:65px 75px;background:#fff1da}main:nth-child(even){background:#064f40;color:#fff8e9}main:nth-child(even) span{color:#ffb374}.brand{font-size:27px}main:last-child{break-after:auto}h1{width:680px;font-size:63px;margin:90px 0 32px}p{width:655px;font-size:29px}.visual{position:absolute;right:106px;top:55px;width:325px;height:602px;object-fit:contain}main:first-child .visual{width:395px;right:65px}footer{position:absolute;bottom:45px;font-size:18px;font-weight:850}`,
    slides
      .map(
        ([t, b, a], i) =>
          `<main>${brand}<h1>${t}</h1><p>${b}</p><img class="visual" src="${img(i === 0 ? "icon" : a)}"><footer>0${i + 1} &nbsp; / &nbsp; 06 &nbsp; · &nbsp; auaudestrouapp.vercel.app</footer></main>`,
      )
      .join(""),
  );
  await pdf("adestradores", "1280px", "720px");
  copyFileSync("public/qr-auaudestrou.png", dir + "qr.png");
  writeFileSync(
    dir + "calendario.csv",
    "\uFEFFDia;Ação\r\n" +
      days.map((a, i) => i + 1 + ';"' + a + '"').join("\r\n"),
  );
  execFileSync(
    "zip",
    [
      "-q",
      "-j",
      "../campanha/kit.zip",
      ...(await import("node:fs"))
        .readdirSync(dir)
        .filter((x) => !x.startsWith(".")),
    ],
    { cwd: dir },
  );
}
