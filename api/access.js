import { createHash, timingSafeEqual } from "node:crypto";
import {
  cookieName,
  createSession,
  expires,
  password,
  policy,
  seconds,
} from "../server/session.js";
const hash = (value) => createHash("sha256").update(value).digest();
const failures = new Map();
export default async function access(req, res) {
  res.setHeader("Cache-Control", policy);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const reply = (code, data = {}) => {
    res.statusCode = code;
    res.end(JSON.stringify(data));
  };
  const host = req.headers.host;
  if (req.method === "GET") {
    const until = await expires(req.headers.cookie, host);
    return reply(until ? 200 : 401, { until });
  }
  if (req.method !== "POST") return reply(405);
  if (
    req.headers.origin !== "https://" + host ||
    req.headers["content-type"]?.split(";")[0] !== "application/json"
  )
    return reply(403);
  const set = (value) =>
    res.setHeader(
      "Set-Cookie",
      cookieName +
        "=" +
        value +
        "; Path=/; Max-Age=" +
        (value ? seconds : 0) +
        "; Secure; HttpOnly; SameSite=Strict",
    );
  if (+req.headers["content-length"] > 4096) return reply(413);
  let body;
  try {
    body = req.body;
  } catch {
    return reply(400);
  }
  if (body?.action === "logout") {
    set("");
    return reply(200);
  }
  if (!password()) return reply(503);
  if (
    body?.action !== "login" ||
    typeof body.password !== "string" ||
    body.password.length > 1024
  )
    return reply(400);
  // Bounded, per-instance backoff. No IPs or login data written to logs.
  const key = hash(
    String(
      req.headers["x-vercel-forwarded-for"] ||
        req.headers["x-forwarded-for"] ||
        req.socket?.remoteAddress,
    ).split(",")[0],
  ).toString("hex");
  const now = Date.now();
  const record = failures.get(key);
  const bucket = record?.end > now ? record : { end: now + 60000, count: 0 };
  if (bucket.count >= 8) {
    res.setHeader("Retry-After", Math.ceil((bucket.end - now) / 1000));
    return reply(429);
  }
  if (!timingSafeEqual(hash(body.password), hash(password()))) {
    bucket.count++;
    if (failures.size >= 4096) failures.delete(failures.keys().next().value);
    failures.set(key, bucket);
    return reply(401);
  }
  failures.delete(key);
  set(await createSession(host));
  return reply(200);
}
