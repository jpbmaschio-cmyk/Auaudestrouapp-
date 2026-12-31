/// <reference types="vite/client" />
import { useEffect, useState, useRef } from "react";
import { RefreshCw } from "lucide-react";
export function Updates({ settings }: { settings: boolean }) {
  const [worker, setWorker] = useState<ServiceWorker | null>(null),
    [message, say] = useState(""),
    [busy, setBusy] = useState(false);
  const [later, defer] = useState(false);
  const check = useRef<() => void>(() => {});
  useEffect(() => {
    if (!("serviceWorker" in navigator) || import.meta.env.DEV) {
      say("Atualizações disponíveis apenas na instalação HTTPS.");
      return;
    }
    const sw = navigator.serviceWorker;
    let reg: ServiceWorkerRegistration | undefined,
      alive = true,
      reloading = false,
      controlled = !!sw.controller;
    function changed() {
      if (controlled && !reloading) {
        reloading = true;
        location.reload();
      }
      controlled = true;
    }
    function inspect() {
      const next = reg?.installing;
      if (reg?.waiting && reg.active) setWorker(reg.waiting);
      if (next)
        next.onstatechange = () => {
          if (next.state === "installed" && reg?.active) {
            setWorker(next);
            say("");
          }
          if (next.state === "redundant")
            say("Falha na atualização. Verifique sua conexão.");
        };
    }
    async function run(manual = false) {
      if (document.hidden && !manual) return;
      if (manual) {
        defer(false);
        say("Verificando…");
      }
      try {
        if (!navigator.onLine) throw Error();
        if (!reg) {
          reg = await sw.register("/sw.js", { updateViaCache: "none" });
          if (!alive) return;
          reg.addEventListener("updatefound", inspect);
        }
        inspect();
        await reg.update();
        inspect();
        if (manual)
          say(
            reg.installing
              ? "Baixando atualização…"
              : reg.waiting
                ? "Atualização disponível."
                : "Você está na versão mais recente.",
          );
      } catch {
        if (manual)
          say(
            "Não foi possível verificar. Confira a conexão e tente novamente.",
          );
      }
    }
    check.current = () => run(true);
    const resume = () => run();
    sw.addEventListener("controllerchange", changed);
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pageshow", resume);
    window.addEventListener("online", resume);
    run();
    return () => {
      alive = false;
      reg?.removeEventListener("updatefound", inspect);
      sw.removeEventListener("controllerchange", changed);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
      window.removeEventListener("online", resume);
    };
  }, []);
  return (
    <>
      {settings && (
        <article>
          <h2>Versão instalada · {import.meta.env.VITE_APP_VERSION}</h2>
          <button onClick={() => check.current()}>
            <RefreshCw size={17} />
            Verificar atualizações
          </button>
          <p role="status">{message}</p>
        </article>
      )}
      {worker && !later && (
        <aside className="upgrade" role="status">
          Nova versão disponível. Salve as edições antes de atualizar.
          <button
            disabled={busy}
            onClick={() => {
              setBusy(true);
              worker.postMessage({ type: "SKIP_WAITING" });
              setTimeout(() => {
                if (worker.state === "activated") location.reload();
                else setBusy(false);
              }, 7000);
            }}
          >
            {busy ? "Atualizando…" : "Atualizar agora"}
          </button>
          <button disabled={busy} onClick={() => defer(true)}>
            Mais tarde
          </button>
        </aside>
      )}
    </>
  );
}
