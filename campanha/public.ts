import { measure, shareApp } from "./share";
document.querySelectorAll("[data-share]").forEach((el) =>
  el.addEventListener("click", async () => {
    measure("compartilhar");
    const m = await shareApp();
    if (m) document.querySelector("#status")!.textContent = m;
  }),
);
document
  .querySelectorAll('a[href^="/#"]')
  .forEach((a) => a.addEventListener("click", () => measure("abrir_app")));
document
  .querySelector('a[href="#instalar"]')
  ?.addEventListener("click", () => measure("instalacao"));
const items = document.querySelectorAll<HTMLButtonElement>(".steps button");
items.forEach(
  (item, i) =>
    (item.onclick = () => {
      items.forEach((b) => b.setAttribute("aria-pressed", String(b === item)));
      const pic = document.querySelector<HTMLImageElement>("#screen")!;
      pic.src = "/campanha/" + item.dataset.pic + ".png";
      pic.alt =
        "Tela da Academia Auau • " + item.querySelector("b")!.textContent;
      document.querySelector("#step")!.textContent = "0" + (i + 1) + " / 04";
    }),
);
export {};
