import { readFileSync, readdirSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import assert from "node:assert/strict";
const folder = mkdtempSync(tmpdir() + "/qr-");
const path = "public/kit/";
let n = 0;
const bad = [];
for (const file of readdirSync(path)) {
  const pdf = file.endsWith(".pdf");
  if (!pdf && !file.endsWith(".png")) continue;
  if (pdf && /manual|plano-|roteiros/.test(file)) continue;
  if (pdf)
    execFileSync("pdftoppm", [
      "-f",
      file === "adestradores.pdf" ? "6" : "1",
      "-singlefile",
      "-scale-to",
      "1500",
      "-png",
      path + file,
      folder + "/qr",
    ]);
  const { data, width, height } = PNG.sync.read(
    readFileSync(pdf ? folder + "/qr.png" : path + file),
  );
  if (
    jsQR(new Uint8ClampedArray(data), width, height)?.data !==
    "https://auaudestrouapp.vercel.app/"
  )
    bad.push(file);
  n++;
}
console.log(n, "arquivos. Falhas:", bad);
assert.deepEqual(bad, []);
