// Server only. No VITE_ prefix and no client-side password verifier.
const enc = new TextEncoder();
export const cookieName = "__Host-auau";
export const seconds = 8 * 60 * 60;
export const password = () => process.env.APP_ACCESS_PASSWORD;
export const policy = "private, no-store, max-age=0, must-revalidate";
const hex = (b) =>
  Array.from(new Uint8Array(b), (n) => n.toString(16).padStart(2, "0")).join(
    "",
  );
async function signingKey() {
  return crypto.subtle.importKey(
    "raw",
    enc.encode("auau-session-v1:" + password()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}
export async function createSession(host) {
  if (!password()) throw Error("Access not configured");
  const payload =
    Date.now() +
    seconds * 1000 +
    "." +
    hex(crypto.getRandomValues(new Uint8Array(16)));
  const sig = await crypto.subtle.sign(
    "HMAC",
    await signingKey(),
    enc.encode(host + "|" + payload),
  );
  return payload + "." + hex(sig);
}
export async function expires(cookie, host) {
  if (!password()) return 0;
  const token = (cookie || "")
    .split(";")
    .map((v) => v.trim())
    .find((v) => v.startsWith(cookieName + "="))
    ?.slice(cookieName.length + 1);
  if (!token || !/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token)) return 0;
  const [end, id, mac] = token.split(".");
  if (+end <= Date.now()) return 0;
  const good = await crypto.subtle.verify(
    "HMAC",
    await signingKey(),
    Uint8Array.from(mac.match(/../g), (s) => parseInt(s, 16)),
    enc.encode(host + "|" + end + "." + id),
  );
  return good ? +end : 0;
}
