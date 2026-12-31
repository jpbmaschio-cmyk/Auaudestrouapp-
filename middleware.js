import { next } from "@vercel/functions";
import { expires, password, policy } from "./server/session.js";
import { login } from "./server/login.js";

const publicPaths = new Set([
  "/api/access",
  "/sw.js",
  "/manifest.json",
  "/favicon.ico",
  "/entrar.js",
  "/entrar.css",
  "/robots.txt",
  ...[16, 32, 48, 152, 167, 180, 192, 512].map((n) => "/cao-v2-" + n + ".png"),
]);
export default async function middleware(request) {
  const url = new URL(request.url);
  if (publicPaths.has(url.pathname)) return next();
  const until = await expires(request.headers.get("cookie"), url.host);
  const headers = {
    "Cache-Control": policy,
    "X-Robots-Tag": "noindex, nofollow",
    Vary: "Cookie",
  };
  if (until) return next({ headers });
  const html =
    request.headers.get("sec-fetch-dest") === "document" ||
    request.headers.get("accept")?.includes("text/html") ||
    url.pathname === "/" ||
    url.pathname.endsWith(".html");
  return new Response(html ? login(!!password()) : null, {
    status: html ? 200 : 401,
    headers: {
      ...headers,
      "Content-Type": "text/html; charset=utf-8",
      "X-Auau-Locked": "1",
      "Content-Security-Policy":
        "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; object-src 'none'",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
