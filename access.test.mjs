import { chromium, webkit, devices } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "node:https";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import middleware from "./middleware.js";
import access from "./api/access.js";
import {
  cookieName,
  createSession,
  expires,
  seconds,
} from "./server/session.js";
const temp = mkdtempSync(tmpdir() + "/auau-test-");
execFileSync(
  "openssl",
  [
    "req",
    "-x509",
    "-newkey",
    "rsa:2048",
    "-nodes",
    "-days",
    "1",
    "-subj",
    "/CN=localhost",
    "-addext",
    "subjectAltName=DNS:localhost,IP:127.0.0.1",
    "-keyout",
    temp + "/key",
    "-out",
    temp + "/cert",
  ],
  { stdio: "ignore" },
);
const asset =
  "/assets/" +
  readdirSync("dist/assets").find(
    (f) => f.startsWith("index-") && f.endsWith(".js"),
  );
const host = "127.0.0.1:4475",
  origin = "https://" + host;
const secret = randomBytes(32).toString("hex");
const set = (value) => {
  process.env.APP_ACCESS_PASSWORD = value;
};
delete process.env.APP_ACCESS_PASSWORD;
const req = (path, cookie = "") =>
  new Request(origin + path, { headers: { cookie } });
assert.match(await (await middleware(req("/"))).text(), /pendente/);
set(secret);
const cookie = cookieName + "=" + (await createSession(host));
assert(await expires(cookie, host));
assert.equal(await expires(cookie, "localhost"), 0);
assert.equal(await expires(cookie + "x", host), 0);
const now = Date.now;
Date.now = () => now() + seconds * 1000 + 1;
assert.equal(await expires(cookie, host), 0);
Date.now = now;
set(randomBytes(32).toString("hex"));
assert.equal(await expires(cookie, host), 0);
set(secret);
for (const path of [
  "/",
  "/conheca.html",
  "/marketing.html",
  "/kit/manual.pdf",
  asset,
  "/campanha/kit.zip",
  "/sitemap.xml",
  "/qualquer",
]) {
  assert.equal((await middleware(req(path))).headers.get("x-auau-locked"), "1");
  assert.equal(
    (await middleware(req(path, cookie))).headers.get("x-middleware-next"),
    "1",
  );
}
console.log("Configuração, assinatura, rotação, prazo e rotas OK");
const server = createServer(
  { key: readFileSync(temp + "/key"), cert: readFileSync(temp + "/cert") },
  async (r, res) => {
    const path = new URL(r.url, origin).pathname;
    const response = await middleware(
      new Request(origin + path, { headers: r.headers }),
    );
    response.headers.forEach((v, k) => {
      if (!k.startsWith("x-middleware")) res.setHeader(k, v);
    });
    if (!response.headers.has("x-middleware-next")) {
      res.statusCode = response.status;
      res.end(await response.text());
      return;
    }
    if (path === "/api/access") {
      let s = "";
      for await (const part of r) s += part;
      r.body = s ? JSON.parse(s) : {};
      return access(r, res);
    }
    try {
      const data = readFileSync("dist" + (path === "/" ? "/index.html" : path));
      res.setHeader(
        "Content-Type",
        {
          js: "application/javascript",
          css: "text/css",
          png: "image/png",
          woff2: "font/woff2",
          html: "text/html",
          json: "application/json",
          svg: "image/svg+xml",
        }[path === "/" ? "html" : path.split(".").pop()] ||
          "application/octet-stream",
      );
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end();
    }
  },
);
await new Promise((r) => server.listen(4475, "127.0.0.1", r));
try {
  for (const device of ["Pixel 7", "iPhone 14", "iPad Pro 11"]) {
    const b = device.startsWith("i")
      ? await webkit.launch()
      : await chromium.launch({ executablePath: "/usr/bin/chromium" });
    try {
      const c = await b.newContext({
        ...devices[device],
        ignoreHTTPSErrors: true,
      });
      const p = await c.newPage();
      p.setDefaultTimeout(11000);
      await p.goto(origin + "/#ajustes");
      const input = p.locator("#senha");
      await input.waitFor();
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      );
      await p.screenshot({ path: temp + "/login-" + device + ".png" });
      await p.locator("#ver").click();
      assert.equal(await input.getAttribute("type"), "text");
      await p.locator("#ver").click();
      await input.fill("teste");
      await p.locator("[type=submit]").click();
      await p.getByText(/Senha incorreta/).waitFor();
      await input.fill(secret);
      await p.locator("[type=submit]").click();
      await p.locator('main[data-route="ajustes"]').waitFor();
      const cookies = await c.cookies();
      assert(
        cookies.some(
          (v) =>
            v.name === cookieName &&
            v.httpOnly &&
            v.secure &&
            v.sameSite === "Strict",
        ),
      );
      assert(
        !JSON.stringify(await p.evaluate(() => ({ ...localStorage }))).includes(
          secret,
        ),
      );
      await p.evaluate(() => localStorage.setItem("test.saved", "preservado"));
      const other = await c.newPage();
      await other.goto(origin + "/marketing.html");
      await other.locator("#filters button").first().waitFor();
      await p.bringToFront();
      await p.getByRole("button", { name: "Sair", exact: true }).click();
      await input.waitFor();
      await other.bringToFront();
      await other.locator("#senha").waitFor({ timeout: 9000 });
      assert.equal(
        await p.evaluate(() => localStorage.getItem("test.saved")),
        "preservado",
      );
      assert.equal((await c.request.get(origin + asset)).status(), 401);
      assert(!(await c.cookies()).some((v) => v.name === cookieName));
      console.log(device, "login, cookie, saída entre abas e preservação OK");
    } finally {
      await b.close();
    }
  }
} finally {
  server.close();
}
