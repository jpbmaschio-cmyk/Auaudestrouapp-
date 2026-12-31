// The precache contains compiled resources only. A running worker can serve
// them offline for up to 15 minutes after a successful server check.
const files = self.__WB_MANIFEST;
const prefix = "auau-private-";
const shell = files.map(
  (item) => new URL(item.url, self.location.origin + "/").pathname,
);
const version =
  prefix + files.find((item) => item.url === "index.html").revision;
let lease = 0,
  epoch = 0,
  wasPublic = false;
async function forget() {
  epoch++;
  lease = 0;
  await Promise.all(
    (await caches.keys())
      .filter((k) => k.startsWith(prefix) || k.startsWith("workbox-"))
      .map((k) => caches.delete(k)),
  );
}
async function status() {
  const generation = epoch;
  try {
    const r = await fetch("/api/access", {
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!r.ok) {
      await forget();
      return r;
    }
    const { until } = await r.clone().json();
    if (generation !== epoch || !Number.isFinite(until) || until <= Date.now())
      return new Response(null, { status: 401 });
    lease = Math.min(until, Date.now() + 900000);
    return r;
  } catch {
    if (Date.now() < lease)
      return Response.json({ until: lease, offline: true });
    return new Response(null, { status: 503 });
  }
}
let pending;
async function warm() {
  if (pending) return pending;
  const generation = epoch;
  pending = (async () => {
    const cache = await caches.open(version);
    await Promise.all(
      shell.map(async (path) => {
        if (await cache.match(path)) return;
        const res = await fetch(path, { cache: "no-store" });
        if (!res.ok || res.headers.has("x-auau-locked"))
          throw Error("Sessão indisponível");
        if (generation === epoch) await cache.put(path, res);
      }),
    );
  })().finally(() => {
    pending = null;
  });
  return pending;
}
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      wasPublic = (await caches.keys()).some((k) => k.startsWith("workbox-"));
      const initial = !(await caches.keys()).some((k) => k.startsWith(prefix));
      const result = await status();
      if (result.ok) await warm();
      else if (result.status !== 401) throw Error("Aguardando conexão");
      // Retire the old, unrestricted Workbox shell immediately on migration.
      if (initial) await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const migrate = wasPublic || keys.some((k) => k.startsWith("workbox-"));
      await Promise.all(
        keys
          .filter(
            (k) =>
              k.startsWith("workbox-") ||
              (k.startsWith(prefix) && k !== version),
          )
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
      if (migrate)
        for (const client of await self.clients.matchAll({ type: "window" }))
          await client.navigate(client.url).catch(() => {});
    })(),
  ),
);
self.addEventListener("message", (e) => {
  if (e.data?.type === "SKIP_WAITING") e.waitUntil(self.skipWaiting());
  if (e.data?.type === "LOCK") e.waitUntil(forget());
});
const unavailable = () =>
  new Response(
    '<!doctype html><html lang="pt-BR"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>AUAUDESTROU</title><p>Conecte-se à internet para validar o acesso.</p><a href="/">Tentar novamente</a></html>',
    {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (url.pathname === "/api/access") {
    if (e.request.method === "GET")
      e.respondWith(
        (async () => {
          const res = await status();
          if (res.ok && !(await caches.has(version)))
            await warm().catch(() => {});
          return res;
        })(),
      );
    return;
  }
  if (e.request.method !== "GET") return;
  const path = url.pathname === "/" ? "/index.html" : url.pathname;
  if (
    !shell.includes(path) ||
    path.startsWith("/entrar.") ||
    path === "/manifest.json" ||
    path.startsWith("/cao-v2-")
  )
    return;
  e.respondWith(
    (async () => {
      if (e.request.mode === "navigate") {
        const r = await status();
        if (!r.ok) return fetch(e.request).catch(unavailable);
        if (!(await caches.has(version))) await warm().catch(() => {});
      }
      if (Date.now() < lease) {
        const hit = await caches.match(path, { cacheName: version });
        if (hit) return hit;
      }
      return fetch(e.request).catch(unavailable);
    })(),
  );
});
