let timer: number;
const channel =
  typeof BroadcastChannel === "function"
    ? new BroadcastChannel("auau-access")
    : null;
let leaving = false;
let deadline = 0;
function lock() {
  if (leaving) return;
  leaving = true;
  navigator.serviceWorker?.controller?.postMessage({ type: "LOCK" });
  document.body.replaceChildren();
  location.replace("/");
}
if (channel) channel.onmessage = lock;
async function verify() {
  if (leaving) return;
  try {
    const res = await fetch("/api/access", { cache: "no-store" });
    if (res.status === 401) return lock();
    if (
      !res.ok ||
      !res.headers.get("content-type")?.includes("application/json")
    )
      throw Error();
    const { until } = await res.json();
    if (!Number.isFinite(until) || until <= Date.now()) return lock();
    clearTimeout(timer);
    deadline = Math.min(until, Date.now() + 900000);
    timer = window.setTimeout(verify, Math.min(deadline - Date.now(), 300000));
    document.documentElement.style.visibility = "";
  } catch {
    if (Date.now() < deadline) {
      document.documentElement.style.visibility = "";
      clearTimeout(timer);
      timer = window.setTimeout(verify, deadline - Date.now());
      return;
    }
    const message = document.createElement("p");
    message.textContent =
      "Não foi possível validar o acesso. Verifique a conexão e abra novamente o aplicativo.";
    const link = document.createElement("a");
    link.href = "/";
    link.textContent = "Tentar novamente";
    document.body.replaceChildren(message, link);
    document.documentElement.style.visibility = "";
    leaving = true;
  }
}
export async function logout() {
  try {
    const r = await fetch("/api/access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    if (!r.ok) throw Error();
    channel?.postMessage("logout");
    lock();
  } catch {
    alert("Conecte-se à internet para concluir a saída com segurança.");
  }
}
if (import.meta.env.PROD) {
  window.addEventListener("pagehide", () => {
    document.documentElement.style.visibility = "hidden";
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) verify();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) document.documentElement.style.visibility = "hidden";
    else verify();
  });
  window.addEventListener("online", verify);
  window.addEventListener("offline", verify);
  document
    .querySelectorAll("[data-logout]")
    .forEach((el) => el.addEventListener("click", logout));
  verify();
}
