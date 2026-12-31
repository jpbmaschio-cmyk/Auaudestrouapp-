import { logout } from "./gate";
import { shareApp } from "./campanha/share";
import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  House,
  Dog,
  GraduationCap,
  ChartNoAxesCombined,
  Settings,
  Moon,
  Sun,
  Bell,
  MapPin,
  ArrowRight,
  ChevronRight,
  UsersRound,
  BookOpen,
  CalendarDays,
  PawPrint,
} from "lucide-react";
import { repository, key, day, type State } from "./data";
import { summary, type Update } from "./training";
import { DogList, Editor, Portrait } from "./Dogs";
import { Progress } from "./Progress";
import { Updates } from "./Updates";
import "./style.css";
import "./premium.css";
import "./local.css";
const Academy = lazy(() =>
  import("./Academy").then((m) => ({ default: m.Academy })),
);
const tabs = [
  ["", "Início", House],
  ["caes", "Cães", Dog],
  ["academia", "Academia", GraduationCap],
  ["evolucao", "Evolução", ChartNoAxesCombined],
  ["ajustes", "Ajustes", Settings],
] as const;
function load() {
  try {
    return repository.load();
  } catch {
    return null;
  }
}
function theme() {
  try {
    return localStorage.getItem("auau.theme") === "dark";
  } catch {
    return false;
  }
}
const routeNow = () => location.hash.slice(1);
function App() {
  const [d, set] = useState(load),
    [route, go] = useState(routeNow),
    [dark, toggle] = useState(theme),
    [msg, tell] = useState("");
  const [page, arg] = route.split("/");
  const [chosen, select] = useState(0);
  const active = d?.profiles[chosen] ? chosen : 0;
  const i = Number(arg ?? active);
  useEffect(() => {
    if (
      arg !== undefined &&
      ["academia", "evolucao", "diario", "editar"].includes(page) &&
      d?.profiles[i]
    )
      select(i);
  }, [route]);
  const [, refreshDay] = useState(day());
  useEffect(() => {
    const refresh = () => refreshDay(day());
    document.addEventListener("visibilitychange", refresh);
    const timer = setInterval(refresh, 60000);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    function changed() {
      go(routeNow());
    }
    function sync(e: StorageEvent) {
      if (e.key === key) set(load());
    }
    window.addEventListener("hashchange", changed);
    window.addEventListener("storage", sync);
    changed();
    return () => {
      window.removeEventListener("hashchange", changed);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useEffect(() => {
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [route]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("auau.theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  useEffect(() => {
    if (msg) {
      const t = setTimeout(() => tell(""), 4000);
      return () => clearTimeout(t);
    }
  }, [msg]);
  if (!d)
    return (
      <main className="wrap">
        <h1>Seus dados locais estão protegidos</h1>
        <p>
          Não conseguimos ler os perfis. Confira o acesso ao armazenamento do
          navegador. Nenhum registro foi substituído.
        </p>
        <button onClick={() => set(load())}>Tentar novamente</button>
      </main>
    );
  const update: Update = (fn, text = "Alterações salvas") => {
    const x = structuredClone(d);
    fn(x);
    try {
      repository.save(x);
      set(x);
      tell(text);
      return true;
    } catch {
      tell(
        "Não foi possível salvar. Confira o espaço livre e se houve edições em outra aba.",
      );
      return false;
    }
  };
  const dog = d.profiles[i],
    name = d.dogs[i],
    settings = ["conta", "ajustes", "legal", "ajuda"].includes(page);
  const props = {
    d,
    route:
      arg === undefined && ["diario", "evolucao"].includes(page)
        ? page + "/" + i
        : route,
    update,
  };
  const first = d.profiles[active],
    stats = first && summary(first, day());
  const home = !page || page === "central";
  const mode = (
    <button
      className="mode"
      aria-label={dark ? "Modo claro" : "Modo escuro"}
      onClick={() => toggle(!dark)}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
  function content() {
    if (!d) return null;
    if (settings)
      return (
        <>
          <h1>Ajustes</h1>
          <button onClick={logout}>Sair</button>
          <article className="heading">
            <strong>Tema {dark ? "escuro" : "claro"}</strong>
            {mode}
          </article>
          <a className="view" href="#alertas">
            Notificações <ChevronRight />
          </a>
          <details open={page === "ajuda"}>
            <summary>Ajuda e instalação</summary>
            <p>
              No iPhone ou iPad, abra o Safari, toque em Compartilhar e em
              Adicionar à Tela de Início. No Android, abra o menu do Chrome e
              escolha Instalar aplicativo.
            </p>
            <p>
              A sessão dura oito horas. Com a academia aberta, o acesso offline
              pode durar até 15 minutos após a última validação. Conecte-se para
              sair. Ao receber uma nova versão, salve suas alterações e toque em
              Atualizar agora.
            </p>
          </details>
          <details open={page === "legal"}>
            <summary>Privacidade e termos de uso</summary>
            <p>
              Os perfis, fotos e registros ficam neste navegador ou instalação.
              Não há conta ou cópia na nuvem. Limpar os dados do site pode
              apagar seu progresso. A versão anterior fica preservada localmente
              para recuperação. Evite dados de pessoas.
            </p>
            <p>
              A academia é educativa. Respeite os limites do cão e consulte um
              profissional em caso de medo, dor ou agressividade. Os
              certificados não têm validade profissional.
            </p>
          </details>
          <button
            onClick={async () => {
              const m = await shareApp();
              if (m) tell(m);
            }}
          >
            Compartilhar aplicativo
          </button>
          <a href="/conheca.html">
            Sobre o AUAUDESTROU <ArrowRight />
          </a>
        </>
      );
    if (page === "alertas")
      return (
        <>
          <h1>Notificações</h1>
          {d.alerts.some((a) => !a.read) && (
            <button
              onClick={() =>
                update((x) => x.alerts.forEach((a) => (a.read = true)))
              }
            >
              Marcar todas como lidas
            </button>
          )}
          {d.alerts.length ? (
            d.alerts.map((a, j) => (
              <article key={j}>
                {!a.read && "Nova · "}
                {a.text}
              </article>
            ))
          ) : (
            <p>Quando você concluir uma atividade, verá a conquista aqui.</p>
          )}
        </>
      );
    if (page === "caes") return <DogList {...props} />;
    if (["academia", "editar", "evolucao", "diario", "agenda"].includes(page)) {
      if (!dog || dog.level < 0 || page === "editar")
        return (
          <>
            <h1>
              {dog
                ? "Personalize o treino de " + name
                : "Vamos conhecer seu cão?"}
            </h1>
            <p>
              Monte um plano de reforço positivo adaptado à rotina do seu cão.
            </p>
            {!dog && first ? (
              <a href="#caes">Escolher um cão</a>
            ) : (
              <Editor
                {...props}
                index={dog ? i : -1}
                finish={() => {
                  if (dog) location.hash = "caes";
                }}
              />
            )}
          </>
        );
      if (["academia", "agenda"].includes(page))
        return <Academy {...props} route={"academia/" + i} />;
      return <Progress {...props} />;
    }
    if (page === "dicas" || page === "tutorial")
      return (
        <>
          <h1>Treinos positivos</h1>
          {[
            "Escolha recompensas que o cão aprecia, como brincar ou receber carinho.",
            "Treine em um lugar tranquilo e recompense imediatamente cada pequena aproximação.",
            "Interrompa diante de cansaço, desconforto ou recusa. Retome em outro momento, sem forçar.",
          ].map((s) => (
            <article key={s}>{s}</article>
          ))}
          <a href="#academia">Abrir academia →</a>
        </>
      );
    return (
      <>
        <small>
          <MapPin size={16} />
          Porto Alegre, RS
        </small>
        <h1>Adestradores</h1>
        <article className="empty">
          <UsersRound size={42} />
          <h2>Ainda não há adestradores cadastrados</h2>
          <p>
            Os perfis, avaliações e agendamentos estarão disponíveis após a
            abertura dos cadastros com acesso seguro.
          </p>
          <a className="primary" href="#academia">
            Conheça a Academia Auau <ArrowRight />
          </a>
        </article>
        <a href="#">Voltar ao início</a>
      </>
    );
  }
  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href="#">
            <img style={{ borderRadius: "22%" }} src="/cao-v2-192.png" alt="" />
            AUAU<span>DESTROU</span>
          </a>
          <div className="row">
            <small>
              <MapPin size={17} />
              Porto Alegre, RS
            </small>
            {mode}
            <a className="bell" href="#alertas" aria-label="Notificações">
              <Bell size={21} />
              {d.alerts.some((a) => !a.read) && <i />}
            </a>
          </div>
        </div>
      </header>
      <main ref={main} tabIndex={-1} className="wrap" data-route={route}>
        {home ? (
          <>
            <div className="hero">
              <small>
                <PawPrint size={17} /> ACADEMIA AUAU · BETA
              </small>
              <h1>
                Grandes conquistas começam com <em>pequenas patadas.</em>
              </h1>
              <p>Treinos positivos no ritmo do seu cão.</p>
              <a className="primary" href="#academia">
                {first ? "Continuar treino" : "Criar plano de treino"}
                <ArrowRight size={19} />
              </a>
            </div>
            <div className="heading today">
              <h2>{first ? "Seu treino" : "Por onde começar"}</h2>
              <a href="#caes">{first ? "Meus cães" : "Perfis dos cães"}</a>
            </div>
            {first && (
              <article className="portrait">
                <Portrait value={first.photo} />
                <div>
                  <strong>{d.dogs[active]}</strong>
                  <p>
                    {stats.weekly} de {first.weekly} práticas nesta semana
                  </p>
                </div>
                <a href={"#diario/" + active}>
                  Diário <ChevronRight />
                </a>
              </article>
            )}
            <div className="paths">
              {(
                [
                  [
                    "academia",
                    CalendarDays,
                    "Plano semanal",
                    "Missões diárias e 50 atividades",
                  ],
                  [
                    "evolucao",
                    ChartNoAxesCombined,
                    "Evolução",
                    "Metas, medalhas e certificados",
                  ],
                  [
                    "adestradores",
                    UsersRound,
                    "Adestradores",
                    "Disponibilidade em Porto Alegre",
                  ],
                  [
                    "dicas",
                    BookOpen,
                    "Dicas de treino",
                    "Como usar o reforço positivo",
                  ],
                ] as const
              ).map(([path, Icon, title, desc]) => (
                <a href={"#" + path} key={path}>
                  <Icon />
                  <div>
                    <strong>{title}</strong>
                    <p>{desc}</p>
                  </div>
                  <ChevronRight />
                </a>
              ))}
            </div>
          </>
        ) : null}
        <section key={route}>
          {!home && (
            <Suspense fallback={<p role="status">Preparando treino…</p>}>
              {content()}
            </Suspense>
          )}
        </section>
        <section>
          <Updates settings={settings} />
        </section>
      </main>
      <nav aria-label="Menu principal">
        {tabs.map(([path, title, Icon]) => (
          <a
            key={path}
            href={"#" + path}
            aria-current={
              page === path ||
              (settings && path === "ajustes") ||
              (page === "diario" && path === "evolucao")
                ? "page"
                : undefined
            }
          >
            <Icon size={22} />
            {title}
          </a>
        ))}
      </nav>
      {msg && (
        <div className="toast" role="status">
          {msg}
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
