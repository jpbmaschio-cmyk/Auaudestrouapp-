import { createRequire } from "node:module";
const { Presentation, PresentationFile } = await import(
  createRequire(import.meta.url).resolve("@oai/artifact-tool")
);
import { readFileSync } from "node:fs";
import { slides } from "./copy.mjs";
const deck = Presentation.create({ slideSize: { width: 1280, height: 720 } });
for (const [i, [title, desc, asset]] of slides.entries()) {
  const s = deck.slides.add();
  const dark = i % 2 === 1;
  s.background.fill = dark ? "#074D40" : "#FFF5E6";
  function text(
    str,
    x,
    y,
    w,
    h,
    size,
    bold = false,
    color = dark ? "#FFFFFF" : "#123E34",
  ) {
    const a = s.shapes.add({
      geometry: "textbox",
      position: { left: x, top: y, width: w, height: h },
      fill: "none",
      line: { fill: "none", width: 0 },
    });
    a.text = str;
    a.text.style = {
      typeface: "Arial",
      fontSize: size,
      bold,
      color,
      verticalAlignment: "middle",
      wrap: "square",
      insets: { left: 0, right: 0, top: 0, bottom: 0 },
    };
  }
  function image(path, x, y, w, h) {
    s.images.add({
      blob: readFileSync("public/" + path),
      contentType: "image/png",
      fit: "contain",
      position: { left: x, top: y, width: w, height: h },
    });
  }
  image("cao-v2-192.png", 74, 56, 45, 45);
  text("AUAUDESTROU   /   BETA", 136, 54, 530, 48, 21, true);
  text(title, 74, 140, 700, 236, 54, true);
  text(desc, 74, 380, 680, 180, 29);
  text(
    "auaudestrouapp.vercel.app",
    74,
    608,
    610,
    56,
    22,
    true,
    dark ? "#FFCF85" : "#006954",
  );
  text("0" + (i + 1), 1180, 620, 70, 50, 20, true);
  if (i === 0) image("cao-v2-512.png", 813, 135, 370, 370);
  else if (asset === "qr") image("qr-auaudestrou.png", 800, 144, 365, 365);
  else image("campanha/" + asset + ".png", 815, 48, 285, 617);
}
const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(process.env.PPTX_OUTPUT || "public/kit/adestradores.pptx");
