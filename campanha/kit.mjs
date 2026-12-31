import { posts, stories, banners, prints, messages, url } from "./copy.mjs";
const files = [
  [
    "manual.pdf",
    "Manual de identidade",
    "Paleta, tipografia, aplicação do logotipo e orientação para impressão.",
  ],
  [
    "plano-30-dias.pdf",
    "Plano de lançamento",
    "Metas propostas, ações orgânicas, calendário e checklist para o responsável.",
  ],
  [
    "calendario.csv",
    "Calendário editável",
    "30 dias de ações para abrir em uma planilha.",
  ],
  [
    "legendas.txt",
    "Legendas e mensagens",
    "Textos de feed, orientações para stories e mensagens por público.",
  ],
  [
    "roteiros.pdf",
    "Roteiros de vídeo",
    "Cinco vídeos verticais e um comercial de 30 segundos com cenas e locução.",
  ],
  [
    "adestradores.pdf",
    "Apresentação para adestradores",
    "Seis páginas para demonstrar o uso do app entre as aulas.",
  ],
  [
    "adestradores.pptx",
    "Apresentação editável",
    "Slides em PowerPoint para o responsável adaptar.",
  ],
  [
    "pet-shops.pdf",
    "Proposta para pet shops",
    "Piloto educativo de 14 dias para avaliação da loja.",
  ],
  [
    "clinicas.pdf",
    "Proposta para clínicas",
    "Material para análise da direção clínica antes de qualquer exposição.",
  ],
  ["qr.png", "QR Code oficial", url],
];
const groups = [
  "Documentos",
  "Instagram",
  "Stories",
  "Banners",
  "Impressão",
  "WhatsApp",
];
const el = (s) => document.querySelector(s);
function node(parent, tag, text, props = {}) {
  const n = document.createElement(tag);
  n.textContent = text;
  Object.assign(n, props);
  parent.append(n);
  return n;
}
const label = (n) => ("0" + n).slice(-2);
function show(k) {
  const wall = el("#gallery");
  wall.replaceChildren();
  el("#filters")
    .querySelectorAll("button")
    .forEach((b, i) => b.setAttribute("aria-pressed", String(k === i)));
  function card(info, title, desc, file, copy, link) {
    const a = node(wall, "article", "");
    if (file?.endsWith(".png"))
      node(a, "img", "", { src: "/kit/" + file, loading: "lazy", alt: title });
    node(a, "small", info);
    node(a, "h3", title);
    node(a, "p", desc);
    const links = node(a, "div", "", { className: "links" });
    if (file)
      node(links, "a", "Baixar " + file.split(".").pop().toUpperCase() + " ↓", {
        href: "/kit/" + file,
        download: file,
      });
    if (copy)
      node(links, "button", "Copiar texto", {
        onclick: async () => {
          try {
            await navigator.clipboard.writeText(copy);
            el("#status").textContent = "Texto copiado.";
            links.querySelector("button").textContent = "Copiado ✓";
          } catch {
            prompt("Copie a mensagem", copy);
          }
        },
      });
    if (link)
      node(links, "a", "Abrir WhatsApp ↗", {
        href: "https://wa.me/?text=" + encodeURIComponent(copy),
        target: "_blank",
        rel: "noopener noreferrer",
      });
  }
  if (!k)
    files.forEach(([file, title, desc], i) =>
      card("KIT / " + label(i + 1), title, desc, file),
    );
  if (k >= 1 && k <= 3)
    [posts, stories, banners][k - 1].forEach(([title, sub, caption], i) => {
      const type = ["post", "story", "banner"][k - 1];
      card(
        [null, "1080 × 1350", "1080 × 1920", "1200 × 630"][k] +
          " PX / " +
          label(i + 1),
        title,
        caption || sub,
        type + "-" + label(i + 1) + ".png",
        k === 1
          ? caption + "\n#AcademiaAuau #PortoAlegre #ReforçoPositivo"
          : sub +
              " " +
              (k === 2 && i === 4 ? url + "kit/adestradores.pdf" : url),
      );
    });
  if (k === 4) {
    const counts = {};
    prints.forEach(([type, w, h, [title, sub]]) => {
      const code = label((counts[type] = (counts[type] || 0) + 1));
      card(
        { cartao: "CARTÃO", panfleto: "PANFLETO", cartaz: "CARTAZ" }[type] +
          " " +
          code +
          " / " +
          w +
          " × " +
          h +
          " MM",
        title,
        sub,
        type + "-" + code + ".pdf",
      );
    });
  }
  if (k === 5)
    messages.forEach(([title, text]) =>
      card("MENSAGEM PARA REVISÃO", title, text, null, text, true),
    );
  el("#status").textContent =
    wall.children.length + " materiais em " + groups[k];
}
groups.forEach((g, i) =>
  node(el("#filters"), "button", g, { onclick: () => show(i) }),
);
show(0);
