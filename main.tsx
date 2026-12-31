import { PawPrint } from "lucide-react";
import { GraduationCap } from "lucide-react";
import { Students, TutorHub } from "./Central";
import { lazy, Suspense } from "react";
const Academy = lazy(() =>
  import("./Academy").then((m) => ({ default: m.Academy })),
);
import { Progress } from "./Progress";
import { DogList, filterPersonal } from "./Dogs";
import {
  Intro,
  ComparePlans,
  FAQ,
  Support,
  Legal,
  Forecast,
  fee,
} from "./Commercial";
import {
  CityMap,
  Tutorial,
  Help,
  Tips,
  Quiz,
  periods,
  matchesPeriod,
  ceiling,
  type Answers,
} from "./Explore";
import { useMemo } from "react";
import {
  Map as MapIcon,
  Sun,
  Moon,
  Scale,
  BookOpen,
  Sparkles,
  CircleHelp,
  Compass,
} from "lucide-react";
import { createRoot } from "react-dom/client";
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  House,
  UserRoundPlus,
  ChevronRight,
  ArrowLeft,
  X,
  Bone,
  Dog,
  Brain,
  Users,
  Footprints,
  Trophy,
  LayoutGrid,
  BadgeCheck,
  Bell,
  CalendarDays,
  UserRound,
} from "lucide-react";
import {
  repository,
  seed,
  norm,
  city,
  areas,
  specialties,
  day,
  dateLabel,
  money,
  professional,
  person,
  type State,
} from "./data";

import "./style.css";
import "./premium.css";
type Values = Record<string, string>;
function Form({
  children,
  label,
  save,
}: {
  children: ReactNode;
  label: string;
  save: (v: Values) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = e.currentTarget;
        const v = Object.fromEntries(
          Array.from(new FormData(f), ([k, x]) => [k, String(x).trim()]),
        );
        if (Object.entries(v).some(([k, value]) => k !== "date" && !value)) {
          alert("Preencha todos os campos.");
          return;
        }
        if (filterPersonal(v)) {
          alert("Use apenas dados fictícios, sem contatos ou documentos.");
          return;
        }
        save(v);
        f.reset();
      }}
    >
      {children}
      <button className="primary">{label}</button>
    </form>
  );
}
function Field({
  title,
  k,
  type = "text",
  value,
  min,
  max,
}: {
  title: string;
  k: string;
  type?: string;
  value?: string | number;
  min?: string | number;
  max?: number;
}) {
  return (
    <label>
      {title}
      <input
        name={k}
        type={type}
        required
        maxLength={400}
        min={min}
        max={max}
        defaultValue={value}
      />
    </label>
  );
}
function Pick({
  title,
  k,
  items,
  value,
}: {
  title: string;
  k: string;
  items: string[];
  value?: string;
}) {
  return (
    <label>
      {title}
      <select name={k} defaultValue={value}>
        {items.map((s, i) => (
          <option key={i}>{s}</option>
        ))}
      </select>
    </label>
  );
}
function Avatar({ i }: { i: number }) {
  const skin = ["#ecb28c", "#965739", "#e9a372", "#bf7850", "#ffcd9d"][i % 5],
    hair = ["#412f2d", "#231e20", "#854528", "#55312a"][i % 4];
  return (
    <svg
      className="avatar"
      viewBox="0 0 80 80"
      aria-label="Avatar ilustrado"
      role="img"
    >
      <rect
        width="80"
        height="80"
        fill={["#ffdcaa", "#c6ece1", "#dce7fc", "#ffded7"][i % 4]}
      />
      <rect
        x="16"
        y={9 + (i % 4)}
        width="48"
        height={i % 2 ? 60 : 40}
        rx="21"
        fill={hair}
      />
      <path
        d="M9 84Q13 58 40 58T71 84"
        fill={["#077667", "#ea763a", "#446493"][i % 3]}
      />
      <rect x="33" y="49" width="14" height="16" rx="7" fill={skin} />
      <rect x="21" y="17" width="38" height="41" rx="19" fill={skin} />
      <path
        d={
          i % 2
            ? "M18 35Q21 1 49 13Q63 18 61 34L47 22Q41 30 18 35"
            : "M19 32Q13 6 40 10Q66 4 60 33L53 23Q27 30 26 24Z"
        }
        fill={hair}
      />
      <g fill="#292524">
        <circle cx="32" cy="37" r="2" />
        <circle cx="48" cy="37" r="2" />
      </g>
      <g fill="none" stroke="#492f28" strokeWidth="1.7" strokeLinecap="round">
        <path d="M35 46q5 6 10 0" />
        {i % 3 === 1 && (
          <>
            <circle cx="32" cy="37" r="6" />
            <circle cx="48" cy="37" r="6" />
            <path d="M38 37h4" />
          </>
        )}
      </g>
    </svg>
  );
}
const labelSlot = (s: string) =>
  dateLabel(s.slice(0, 10)) + " às " + s.slice(11);
const empty = {
  bairro: "Todos",
  nota: "Todas",
  preco: "Qualquer",
  experience: "Qualquer",
  period: "Qualquer",
  order: "Destaques",
  date: "",
};
function App() {
  const [d, set] = useState(() => {
      try {
        return repository.load();
      } catch {
        return seed();
      }
    }),
    [route, navigate] = useState(location.hash.slice(1)),
    [notice, tell] = useState(""),
    [q, query] = useState(""),
    [tag, choose] = useState(""),
    [filters, filter] = useState(empty);
  const [selection, select] = useState<number[]>([]),
    [district, pick] = useState(""),
    [answers, answer] = useState<Answers | null>(null);
  const [dark, theme] = useState(() => {
    try {
      return localStorage.getItem("auau.theme") === "dark";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("auau.theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  const restore = useRef<HTMLDialogElement>(null);
  function start(s: string) {
    reset();
    choose(s);
    location.hash = "";
    window.scrollTo(0, 0);
  }
  const dialog = useRef<HTMLDialogElement>(null);
  const trail = useRef([location.hash.slice(1)]);
  useEffect(() => {
    function change() {
      const next = location.hash.slice(1);
      const i = trail.current.indexOf(next);
      if (!next) trail.current = [""];
      else if (i >= 0) trail.current.length = i + 1;
      else trail.current.push(next);
      navigate(next);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => tell(""), 3300);
      return () => clearTimeout(t);
    }
  }, [notice]);
  function update(fn: (x: State) => void, msg = "Alterações salvas") {
    const x = structuredClone(d);
    fn(x);
    try {
      repository.save(x);
      set(x);
      tell(msg);
      return true;
    } catch {
      set(x);
      tell("Armazenamento indisponível. Dados temporários nesta aba.");
      return true;
    }
  }
  useEffect(() => {
    function sync(e: StorageEvent) {
      if (e.key === "auau.poa.beta1") {
        try {
          set(repository.load());
        } catch {
          tell("Não foi possível ler os dados desta aba.");
        }
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    answer(null);
    select([]);
  }, [d.u, d.logged]);
  const [page, arg, source] = route.split("/"),
    id = Number(arg),
    { users, pros, u, p, bookings } = d,
    user = users[u],
    pro = pros[p],
    logged = d.logged && user.active;
  const admin = page.startsWith("admin"),
    work = page.startsWith("pro"),
    saved = page === "favoritos";
  const reset = () => {
    query("");
    choose("");
    filter(empty);
    pick("");
  };
  const index = useMemo(() => {
    const groups = pros.map(() => [] as State["reviews"]);
    for (const r of d.reviews) if (r.visible) groups[r.p]?.push(r);
    return pros.map((t, i) => ({
      reviews: groups[i],
      rating:
        groups[i].reduce((a, b) => a + b.stars, 0) / (groups[i].length || 1),
      price: Math.min(...t.services.map((s) => s.price)),
      text: norm(
        [t.name, t.area, ...t.skills, ...t.services.map((s) => s.title)].join(
          " ",
        ),
      ),
    }));
  }, [pros, d.reviews]);
  const reviews = (i: number) => index[i].reviews,
    rating = (i: number) => index[i].rating,
    price = (i: number) => index[i].price;
  const live = (i: number) =>
    pros[i]?.active &&
    pros[i].approved &&
    pros[i].paid &&
    pros[i].city === city.id;
  const chosen = selection.filter(live);
  function toggle(i: number) {
    if (!chosen.includes(i) && chosen.length === 3) {
      tell("Limite de três. Remova um perfil para trocar.");
      return;
    }
    select(chosen.includes(i) ? chosen.filter((v) => v !== i) : [...chosen, i]);
  }
  const filtered =
    q || tag || JSON.stringify(filters) !== JSON.stringify(empty);
  const words = norm(q).split(/\s+/);
  const maxPrice = ceiling(filters.preco),
    minRating = parseFloat(filters.nota.replace(",", ".")) || 0,
    minYears = parseInt(filters.experience) || 0;
  const results =
    page && !saved && page !== "mapa"
      ? []
      : pros
          .map((_, i) => i)
          .filter((i) => {
            const t = pros[i];
            return (
              live(i) &&
              (saved
                ? user.favorites.includes(i)
                : (!tag || t.skills.includes(tag)) &&
                  (filters.bairro === "Todos" || filters.bairro === t.area) &&
                  price(i) <= maxPrice &&
                  rating(i) >= minRating &&
                  t.years >= minYears &&
                  ((!filters.date && filters.period === "Qualquer") ||
                    available(i).some(
                      (s) =>
                        s.startsWith(filters.date) &&
                        matchesPeriod(s, filters.period),
                    )) &&
                  words.every((w) => index[i].text.includes(w)))
            );
          })
          .sort((a, b) =>
            filters.order === "Menor preço"
              ? price(a) - price(b)
              : filters.order === "Melhor nota"
                ? rating(b) - rating(a)
                : filters.order === "Mais experiência"
                  ? pros[b].years - pros[a].years
                  : 0,
          );
  const login = (
    <article>
      <h2>Entre para continuar</h2>
      <p>Conta gratuita para tutores. Use somente dados fictícios.</p>
      <a className="view" href="#conta">
        Entrar ou criar conta
      </a>
    </article>
  );
  const link = (path: string, name: string) => (
    <a className="view" key={path} href={"#" + path}>
      {name}
      <ChevronRight size={17} />
    </a>
  );
  function card(i: number, detail = false) {
    const t = pros[i],
      liked = logged && user.favorites.includes(i);
    return (
      <article key={i}>
        <div className="row">
          <Avatar i={i} />
          <div>
            <strong>
              {t.name}
              <BadgeCheck size={18} fill="#008269" color="white" />
            </strong>
            <small>
              <MapPin size={15} />
              {t.area}
            </small>
            <small>
              <Star fill="#ffb125" color="#ffb125" size={16} />
              {rating(i) ? rating(i).toFixed(1).replace(".", ",") : "Novo"} (
              {reviews(i).length} avaliações)
            </small>
          </div>
          <button
            className="heart"
            aria-label={liked ? "Remover dos favoritos" : "Favoritar " + t.name}
            aria-pressed={liked}
            onClick={() => {
              if (!logged) {
                location.hash = "conta";
                return;
              }
              update(
                (x) =>
                  (x.users[u].favorites = liked
                    ? user.favorites.filter((v) => v !== i)
                    : [...user.favorites, i]),
                liked ? "Removido dos favoritos" : "Perfil salvo nos favoritos",
              );
            }}
          >
            <Heart size={21} fill={liked ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="tags">
          <small className="demoTag">Perfil fictício</small>
          {t.skills.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <small>
          <b>A partir de {money(price(i))}</b> · {t.years} anos de experiência
        </small>
        <div className="compareLine">
          <button
            className="compare"
            aria-pressed={chosen.includes(i)}
            aria-label={
              (chosen.includes(i) ? "Remover da comparação: " : "Comparar: ") +
              t.name
            }
            onClick={() => toggle(i)}
          >
            <Scale size={16} />
            {chosen.includes(i) ? "Selecionado" : "Comparar"}
          </button>
          {chosen.length > 0 && (
            <a href="#comparar">Ver comparação ({chosen.length})</a>
          )}
        </div>
        {detail ? (
          <p>{t.bio}</p>
        ) : (
          link("perfil/" + i + "/" + page, "Ver perfil")
        )}
      </article>
    );
  }
  function home() {
    return saved && !logged ? (
      login
    ) : (
      <>
        {!saved && (
          <>
            <div className="hero">
              <h1>
                Encontre o adestrador
                <br />
                <em>ideal para seu cão</em>
              </h1>
              <p>Explore a demonstração em Porto Alegre.</p>
              <a className="meet" href="/conheca.html">
                Conheça o app →
              </a>
            </div>
            <div className="quick">
              <a href="#central">
                <PawPrint />
                Central do tutor
              </a>
              <a href="#academia/0">
                <GraduationCap />
                Academia Auau
              </a>
              <a href="#ideal">
                <Sparkles />
                Encontrar meu adestrador
              </a>
              <a href="#mapa">
                <MapIcon />
                Mapa
              </a>
              <a href="#comparar">
                <Scale />
                Comparar{chosen.length ? " (" + chosen.length + ")" : ""}
              </a>
              <a href="#dicas">
                <BookOpen />
                Dicas
              </a>
              <a href="#tutorial">
                <Compass />
                Tutorial
              </a>
            </div>
            <div className="search">
              <label>
                <Search />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => query(e.target.value)}
                  placeholder="Nome, bairro ou especialidade"
                  aria-label="Buscar adestradores"
                />
              </label>
              <button
                aria-label="Filtros"
                className="primary"
                onClick={() => {
                  dialog.current?.querySelector("form")?.reset();
                  dialog.current?.showModal();
                }}
              >
                <SlidersHorizontal size={19} />
                Filtros{filters !== empty && " •"}
              </button>
            </div>
            <div className="chips">
              {["", ...specialties].map((s, i) => {
                const Icon = [
                  LayoutGrid,
                  Dog,
                  Bone,
                  Brain,
                  Users,
                  Footprints,
                  Trophy,
                ][i];
                return (
                  <button
                    key={s}
                    aria-pressed={tag === s}
                    onClick={() => choose(tag === s ? "" : s)}
                  >
                    <Icon size={18} />
                    {s || "Todos"}
                  </button>
                );
              })}
            </div>
            <dialog ref={dialog} aria-label="Filtros">
              <Form
                key={JSON.stringify(filters) + tag}
                label="Aplicar filtros"
                save={(v) => {
                  filter({
                    bairro: v.bairro,
                    nota: v.nota,
                    preco: v.preco,
                    period: v.period,
                    experience: v.experience,
                    order: v.order,
                    date: v.date || "",
                  });
                  pick("");
                  choose(v.tag === "Todas" ? "" : v.tag);
                  dialog.current?.close();
                }}
              >
                <div className="heading">
                  <h2>Filtros</h2>
                  <button
                    type="button"
                    aria-label="Fechar"
                    onClick={() => dialog.current?.close()}
                  >
                    <X />
                  </button>
                </div>
                <Pick
                  title="Bairro"
                  k="bairro"
                  items={["Todos", ...areas]}
                  value={filters.bairro}
                />
                <Pick
                  title="Especialidade"
                  k="tag"
                  items={["Todas", ...specialties]}
                  value={tag || "Todas"}
                />
                <Pick
                  title="Preço por aula"
                  k="preco"
                  items={[
                    "Qualquer",
                    "Até R$ 80",
                    "Até R$ 100",
                    "Até R$ 130",
                    "Até R$ 180",
                  ]}
                  value={filters.preco}
                />
                <Pick
                  title="Avaliação mínima"
                  k="nota"
                  items={["Todas", "4,5", "4,8", "5"]}
                  value={filters.nota}
                />
                <Pick
                  title="Experiência mínima"
                  k="experience"
                  items={["Qualquer", "3 anos", "5 anos", "10 anos"]}
                  value={filters.experience}
                />
                <Pick
                  title="Turno disponível"
                  k="period"
                  items={periods}
                  value={filters.period}
                />
                <label>
                  Data disponível (opcional)
                  <input
                    type="date"
                    min={day()}
                    name="date"
                    defaultValue={filters.date}
                  />
                </label>
                <Pick
                  title="Ordenar por"
                  k="order"
                  items={[
                    "Destaques",
                    "Menor preço",
                    "Melhor nota",
                    "Mais experiência",
                  ]}
                  value={filters.order}
                />
              </Form>
            </dialog>
          </>
        )}
        <div className="heading">
          <h2>
            {saved
              ? "Favoritos"
              : filtered
                ? "Resultados da busca"
                : "Adestradores em destaque"}
          </h2>
          {!saved && filtered ? (
            <button onClick={reset}>Limpar filtros</button>
          ) : (
            <small>{results.length} profissionais</small>
          )}
        </div>
        <div className="grid">{results.map((i) => card(i))}</div>
        {!results.length && (
          <article>
            <p>
              {saved
                ? "Toque no coração para salvar um perfil."
                : "Nenhum resultado. Tente outro filtro."}
            </p>
            <a href="#" onClick={reset}>
              Ver todos
            </a>
          </article>
        )}
      </>
    );
  }
  function available(i: number) {
    return pros[i].slots
      .filter(
        (s) =>
          new Date(s.replace(" ", "T") + ":00-03:00").getTime() > Date.now() &&
          !bookings.some(
            (b) => b.p === i && b.slot === s && b.status !== "Cancelada",
          ),
      )
      .sort();
  }
  function profile() {
    if (!live(id)) return <p>Perfil indisponível.</p>;
    const t = pros[id],
      slots = available(id),
      hint = source === "ideal" ? answers : null,
      suggestedSlot = slots.find((s) =>
        hint
          ? matchesPeriod(s, hint.period)
          : s.startsWith(filters.date) && matchesPeriod(s, filters.period),
      ),
      suggestedService = t.services.findIndex((s) => s.price === price(id)),
      services = t.services.map((s) => s.title + " • " + money(s.price));
    return (
      <>
        {card(id, true)}
        <h2>Serviços</h2>
        <article>
          {t.services.map((s) => (
            <p key={s.title}>
              {s.title} • <b>{money(s.price)}</b>
            </p>
          ))}
        </article>
        <h2>Agendar aula</h2>
        {!logged ? (
          login
        ) : (
          <>
            {!user.dogs.length ? (
              link("caes/" + id, "Cadastre seu cão")
            ) : !slots.length ? (
              <p>Sem horários disponíveis.</p>
            ) : (
              <Form
                label="Solicitar agendamento"
                save={(v) => {
                  const service = t.services[services.indexOf(v.service)],
                    slot = slots.find((s) => labelSlot(s) === v.slot)!;
                  if (
                    !available(id).includes(slot) ||
                    bookings.some(
                      (b) =>
                        b.u === u &&
                        b.slot === slot &&
                        b.status !== "Cancelada",
                    )
                  )
                    return tell("Horário indisponível. Escolha outro.");
                  if (
                    update((x) => {
                      x.bookings.unshift({
                        p: id,
                        u,
                        dog: v.dog,
                        slot,
                        service: service.title,
                        price: service.price,
                        status: "Pendente",
                      });
                      x.reviews.forEach((r) => {
                        if (r.lesson >= 0) r.lesson++;
                      });
                      x.alerts.unshift({
                        u,
                        text: "Aula solicitada com " + t.name,
                        read: false,
                      });
                    }, "Aula solicitada!")
                  )
                    location.hash = "agenda";
                }}
              >
                <Pick title="Cão" k="dog" items={user.dogs} value={hint?.dog} />
                <Pick
                  title="Serviço"
                  k="service"
                  items={services}
                  value={services[suggestedService]}
                />
                <Pick
                  title="Data e horário"
                  k="slot"
                  items={slots.map(labelSlot)}
                  value={suggestedSlot ? labelSlot(suggestedSlot) : undefined}
                />
              </Form>
            )}
            {link("chat/" + id, "Conversar com " + t.name)}
          </>
        )}
        <h2>Avaliações</h2>
        {reviews(id).map((r, j) => (
          <article key={j}>
            <b>
              {users[r.u].name} · ★ {r.stars}
            </b>
            <p>{r.text}</p>
          </article>
        ))}
        {logged && (
          <Form
            label="Enviar denúncia"
            save={(v) =>
              update(
                (x) => x.reports.unshift({ p: id, text: v.text, done: false }),
                "Denúncia enviada ao painel local",
              )
            }
          >
            <Field title="Relatar um problema" k="text" />
          </Form>
        )}
      </>
    );
  }
  function agenda(mode: string) {
    const list = bookings
      .map((b, i) => ({ ...b, i }))
      .filter(
        (b) =>
          mode === "admin" ||
          (mode === "pro"
            ? b.p === p
            : b.u === u && (!arg || b.dog === user.dogs[id])),
      );
    function group(history: boolean) {
      const rows = list
        .filter(
          (b) => ["Cancelada", "Concluída"].includes(b.status) === history,
        )
        .sort((a, b) => a.slot.localeCompare(b.slot) * (history ? -1 : 1));
      return (
        <>
          <h2>{history ? "Histórico" : "Próximas aulas"}</h2>
          {!rows.length && <p>Nenhuma aula aqui.</p>}
          {rows.map((b) => (
            <article key={b.i}>
              <small>
                {labelSlot(b.slot)} · {b.status}
              </small>
              <strong>
                {b.dog} • {b.service}
              </strong>
              <p>
                {users[b.u].name} com {pros[b.p].name} · {money(b.price)}
              </p>
              {!history && (
                <div className="actions">
                  {(mode === "t"
                    ? ["Cancelada"]
                    : [
                        b.status === "Pendente" ? "Confirmada" : "Concluída",
                        "Cancelada",
                      ]
                  ).map((s) => (
                    <button
                      key={s}
                      onClick={() =>
                        update((x) => {
                          x.bookings[b.i].status = s;
                          x.alerts.unshift({
                            u: b.u,
                            text: "Aula de " + b.dog + ": " + s,
                            read: false,
                          });
                        })
                      }
                    >
                      {s === "Cancelada"
                        ? "Cancelar"
                        : s === "Confirmada"
                          ? "Confirmar"
                          : "Concluir"}
                    </button>
                  ))}
                </div>
              )}
              {mode === "t" &&
                b.status === "Concluída" &&
                !d.reviews.some((r) => r.lesson === b.i) && (
                  <Form
                    label="Publicar avaliação"
                    save={(v) =>
                      update(
                        (x) =>
                          x.reviews.unshift({
                            p: b.p,
                            u,
                            text: v.text,
                            stars: +v.stars,
                            visible: true,
                            lesson: b.i,
                          }),
                        "Avaliação publicada",
                      )
                    }
                  >
                    <Pick
                      title="Estrelas"
                      k="stars"
                      items={["5", "4", "3", "2", "1"]}
                    />
                    <Field title="Como foi a aula?" k="text" />
                  </Form>
                )}
              {mode !== "admin" &&
                link(
                  mode === "t" ? "chat/" + b.p : "prochat/" + b.u,
                  "Conversar",
                )}
            </article>
          ))}
        </>
      );
    }
    return (
      <>
        {group(false)}
        {group(true)}
      </>
    );
  }
  function chat() {
    const a = work ? id : u,
      b = work ? p : id;
    if (!users[a]?.active || !pros[b]?.active)
      return <p>Conversa indisponível.</p>;
    const name = work ? users[a].name : pros[b].name;
    return (
      <>
        <h2>{name}</h2>
        <p>Conversa simulada • respostas automáticas</p>
        <article>
          {d.messages
            .filter((m) => m.u === a && m.p === b)
            .map((m, i) => (
              <p
                className={m.from === (work ? "p" : "t") ? "mine" : "theirs"}
                key={i}
              >
                {m.text}
              </p>
            ))}
        </article>
        <Form
          label="Enviar"
          save={(v) =>
            update((x) => {
              x.messages.push(
                { u: a, p: b, from: work ? "p" : "t", text: v.text },
                {
                  u: a,
                  p: b,
                  from: work ? "t" : "p",
                  text: work
                    ? "Combinado! Vou conferir minha agenda."
                    : "Agradeço o contato! Confira os horários no meu perfil.",
                },
              );
              x.alerts.unshift({
                u: a,
                text: "Nova mensagem de " + pros[b].name,
                read: false,
              });
            }, "Mensagem enviada")
          }
        >
          <Field title="Mensagem" k="text" />
        </Form>
        {!work && link("perfil/" + b, "Ver perfil")}
      </>
    );
  }
  const basic = (n = "", a = areas[0]) => (
    <>
      <Field title="Nome fictício" k="name" value={n} />
      <Pick title="Bairro" k="area" value={a} items={areas} />
    </>
  );
  function account() {
    return (
      <>
        <h2>Conta do tutor</h2>
        <p>Acesso gratuito, sem mensalidade. O login é simulado, sem senha.</p>
        {logged ? (
          <>
            <article>
              <strong>{user.name}</strong>
              <p>
                {user.area} • {user.dogs.length} cão(ães)
              </p>
              {link("central", "Central do tutor")}
              {link("caes", "Meus cães")}
              {link("mensagens", "Conversas")}
              {link("alertas", "Notificações")}
              {link("ajustes", "Configurações")}
              <button
                onClick={() => update((x) => (x.logged = false), "Você saiu")}
              >
                Sair
              </button>
            </article>
          </>
        ) : (
          <Form
            label="Entrar"
            save={(v) => {
              const a = users.findIndex(
                (t, i) => i + " • " + t.name === v.user,
              );
              if (!users[a].active)
                return tell("Cadastro desativado pelo administrador");
              update((x) => {
                x.u = a;
                x.logged = true;
              }, "Você entrou");
            }}
          >
            <Pick
              title="Escolha uma conta de teste"
              k="user"
              items={users.map((t, i) => i + " • " + t.name)}
            />
          </Form>
        )}
        {link("registro", "Cadastrar novo tutor")}
        {link("admin", "Painel administrativo")}
        {link("planos", "Planos e preços")}
        {link("anunciar", "Anunciar como adestrador")}
        {link("suporte", "Suporte")}
        {link("ajuda", "Central de ajuda")}
        {link("dicas", "Dicas de adestramento")}
        {link("tutorial", "Tutorial interativo")}
        {link("legal", "Privacidade e termos de uso")}
        <button onClick={() => restore.current?.showModal()}>
          Restaurar dados de demonstração
        </button>
        <dialog ref={restore} aria-label="Restaurar demonstração">
          <article>
            <h2>Restaurar demonstração?</h2>
            <p>
              Isso apaga cadastros, reservas, mensagens, favoritos e alterações
              deste navegador. O tema será mantido. Não é possível desfazer.
            </p>
            <div className="actions">
              <button onClick={() => restore.current?.close()}>Cancelar</button>
              <button
                onClick={() => {
                  restore.current?.close();
                  update(
                    (x) => Object.assign(x, seed()),
                    "Dados de demonstração restaurados",
                  );
                  select([]);
                  answer(null);
                  start("");
                }}
              >
                Confirmar restauração
              </button>
            </div>
          </article>
        </dialog>
      </>
    );
  }
  function tutor() {
    if (page === "registro")
      return (
        <Form
          label="Cadastrar tutor"
          save={(v) => {
            if (
              update((x) => {
                x.u = x.users.push(person(v.name, v.area)) - 1;
                x.logged = true;
              }, "Conta criada")
            )
              location.hash = "caes";
          }}
        >
          {basic()}
        </Form>
      );
    if (!logged) return login;
    switch (page) {
      case "ajustes":
        return (
          <Form
            key={user.name + user.area}
            label="Salvar conta"
            save={(v) => update((x) => Object.assign(x.users[u], v))}
          >
            {basic(user.name, user.area)}
          </Form>
        );
      case "caes":
        return <DogList d={d} update={update} route={route} />;
      case "alertas":
        return (
          <>
            <h2>Notificações</h2>
            <button
              onClick={() =>
                update((x) =>
                  x.alerts.forEach((a) => {
                    if (a.u === u) a.read = true;
                  }),
                )
              }
            >
              Marcar todas como lidas
            </button>
            {!d.alerts.some((a) => a.u === u) && <p>Você está em dia.</p>}
            {d.alerts.map(
              (a, i) =>
                a.u === u && (
                  <article key={i}>
                    <small>{a.read ? "Lida" : "● Nova"}</small>
                    {a.text}
                  </article>
                ),
            )}
            {link("agenda", "Minha agenda")}
            {link("mensagens", "Mensagens")}
          </>
        );
      case "mensagens":
        return (
          <>
            <h2>Conversas</h2>
            {[
              ...new Set(d.messages.filter((m) => m.u === u).map((m) => m.p)),
            ].map((i) => link("chat/" + i, pros[i].name))}
            {link("", "Buscar profissionais")}
          </>
        );
      case "chat":
        return chat();
      default:
        return (
          <>
            {arg && link("agenda", "Ver todos os cães")}
            {agenda("t")}
          </>
        );
    }
  }
  function stats(items: [string, string | number][]) {
    return (
      <div className="stats">
        {items.map(([title, val]) => (
          <article key={title}>
            <small>{title}</small>
            <strong>{val}</strong>
          </article>
        ))}
      </div>
    );
  }
  const pitch =
    "Por apenas R$ 20 por mês, divulgue seu trabalho e alcance novos clientes!";
  const skills = (chosen: string[] = []) => (
    <fieldset>
      <legend>Especialidades</legend>
      {specialties.map((s) => (
        <label key={s}>
          <input type="checkbox" name={s} defaultChecked={chosen.includes(s)} />
          {s}
        </label>
      ))}
    </fieldset>
  );
  function professionalPage() {
    const lessons = bookings.filter((b) => b.p === p),
      clients = [...new Set(lessons.map((b) => b.u))],
      contacts = [
        ...new Set([
          ...clients,
          ...d.messages.filter((m) => m.p === p).map((m) => m.u),
        ]),
      ];
    const status = !pro.active
      ? "Desativado"
      : !pro.approved
        ? "Aguardando aprovação"
        : !pro.paid
          ? "Assinatura pausada"
          : "Visível na busca";
    switch (page) {
      case "pro":
        return (
          <>
            <h2>Área do adestrador</h2>
            <div className="promo">
              <b>{pitch}</b>
              <p>Sem comissão sobre as aulas.</p>
              {link("anunciar", "Conhecer benefícios")}
              {link("proregistro", "Cadastrar profissional")}
            </div>
            <label>
              Perfil demonstrativo
              <select
                value={p}
                onChange={(e) => {
                  const v = +e.target.value;
                  update((x) => (x.p = v), "Perfil selecionado");
                }}
              >
                {pros.map((t, i) => (
                  <option key={i} value={i}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>
            <article>
              <div className="row">
                <Avatar i={p} />
                <div>
                  <strong>{pro.name}</strong>
                  <small>{status}</small>
                </div>
              </div>
            </article>
            {!pro.active ? (
              <p>Reative este perfil no painel administrativo.</p>
            ) : (
              <>
                {stats([
                  ["Clientes", new Set([...clients, ...pro.clients]).size],
                  ["Aulas", lessons.length],
                  [
                    "Pendentes",
                    lessons.filter((b) => b.status === "Pendente").length,
                  ],
                  ["Nota média", rating(p).toFixed(1).replace(".", ",")],
                ])}
                {link("proalunos", "Alunos e planos")}
                {link("proagenda", "Gerenciar aulas")}
                {link("procal", "Calendário de disponibilidade")}
                {link("proclientes", "Clientes e conversas")}
                {link("proeditar", "Editar perfil")}
                {link("proservicos", "Serviços e preços")}
                {link("proplano", "Minha assinatura")}
                {live(p) && link("perfil/" + p + "/pro", "Ver perfil público")}
              </>
            )}
            {link("admin", "Painel administrativo")}
          </>
        );
      case "proregistro":
      case "proeditar": {
        const newPro = page === "proregistro";
        return (
          <>
            <h2>{newPro ? "Cadastro profissional" : "Editar perfil"}</h2>
            {newPro && (
              <p>
                {pitch} Cadastro local sujeito à aprovação no painel
                administrativo. Nenhuma cobrança.
              </p>
            )}
            <Form
              key={JSON.stringify(pro)}
              label={newPro ? "Registrar interesse" : "Salvar perfil"}
              save={(v) => {
                const selected = specialties.filter((s) => v[s]);
                if (!selected.length)
                  return tell("Selecione uma especialidade");
                if (
                  update(
                    (x) => {
                      const t = newPro
                        ? professional(v.name, v.area, 0)
                        : x.pros[p];
                      Object.assign(t, {
                        name: v.name,
                        area: v.area,
                        years: +v.years,
                        bio: v.bio,
                        skills: selected,
                      });
                      if (newPro) {
                        t.approved = false;
                        t.paid = false;
                        t.slots = [];
                        t.services = [{ title: v.service, price: +v.price }];
                        x.p = x.pros.push(t) - 1;
                      }
                    },
                    newPro
                      ? "Cadastro enviado para aprovação"
                      : "Perfil atualizado",
                  )
                )
                  location.hash = "pro";
              }}
            >
              {basic(newPro ? "" : pro.name, newPro ? areas[0] : pro.area)}
              <Field
                title="Anos de experiência"
                k="years"
                type="number"
                min={0}
                max={70}
                value={newPro ? 0 : pro.years}
              />
              <Field
                title="Apresentação"
                k="bio"
                value={newPro ? "" : pro.bio}
              />
              {skills(newPro ? [] : pro.skills)}
              {newPro && (
                <>
                  <Field title="Primeiro serviço" k="service" />
                  <Field
                    title="Preço em reais"
                    type="number"
                    k="price"
                    min={1}
                  />
                </>
              )}
            </Form>
          </>
        );
      }
      case "proplano":
        return (
          <>
            <h2>Minha assinatura</h2>
            <small>Simulação • {pro.name}</small>
            <article>
              <strong>Plano profissional • {money(fee)} por mês</strong>
              <p>{pitch}</p>
              <p>
                Comissão de 0% sobre aulas. Nenhum pagamento ou renovação real.
                Pausar oculta o perfil da busca sem excluir aulas.
              </p>
              <p>
                {pro.paid ? "Plano ativo" : "Plano inativo"} • {status}
              </p>
              <button
                className="primary"
                onClick={() => update((x) => (x.pros[p].paid = !pro.paid))}
              >
                {pro.paid ? "Pausar assinatura" : "Ativar assinatura"}
              </button>
            </article>
            {link("assinatura", "Perguntas sobre a assinatura")}
            {link("suporte", "Suporte")}
          </>
        );
      case "proservicos":
        return (
          <>
            <h2>Serviços e preços</h2>
            {pro.services.map((s, i) => (
              <article key={i}>
                <strong>
                  {s.title} • {money(s.price)}
                </strong>
                {pro.services.length > 1 && (
                  <button
                    onClick={() =>
                      update((x) => x.pros[p].services.splice(i, 1))
                    }
                  >
                    Excluir serviço
                  </button>
                )}
              </article>
            ))}
            <Form
              label="Salvar serviço"
              save={(v) =>
                update((x) => {
                  const t = x.pros[p],
                    s = t.services.find((s) => norm(s.title) === norm(v.title));
                  if (s) s.price = +v.price;
                  else t.services.push({ title: v.title, price: +v.price });
                })
              }
            >
              <Field title="Serviço" k="title" />
              <Field
                title="Preço em reais"
                k="price"
                type="number"
                min={1}
                max={99999}
              />
              <small>Use o mesmo nome para atualizar o preço.</small>
            </Form>
          </>
        );
      case "procal":
        return (
          <>
            <h2>Calendário de disponibilidade</h2>
            <p>Horário de Porto Alegre</p>
            <Form
              label="Adicionar horário"
              save={(v) => {
                const slot = v.date + " " + v.time;
                if (
                  pro.slots.includes(slot) ||
                  new Date(slot.replace(" ", "T") + ":00-03:00").getTime() <=
                    Date.now()
                )
                  return tell("Escolha um horário futuro e livre");
                update((x) => x.pros[p].slots.push(slot));
              }}
            >
              <Field title="Data" k="date" type="date" min={day()} />
              <Field title="Hora" k="time" type="time" />
            </Form>
            {[...pro.slots].sort().map((s) => (
              <article key={s}>
                <strong>{labelSlot(s)}</strong>
                {available(p).includes(s) ? (
                  <button
                    onClick={() =>
                      update(
                        (x) =>
                          (x.pros[p].slots = pro.slots.filter((t) => t !== s)),
                      )
                    }
                  >
                    Remover horário
                  </button>
                ) : (
                  <small>Reservado ou encerrado</small>
                )}
              </article>
            ))}
          </>
        );
      case "proclientes":
        return (
          <>
            <h2>Clientes e conversas</h2>
            {contacts.map((a) => (
              <article key={a}>
                <strong>{users[a].name}</strong>
                <p>
                  {users[a].dogs.join(", ")} ·{" "}
                  {lessons.filter((b) => b.u === a).length} aula(s)
                </p>
                {link("prochat/" + a, "Conversar")}
              </article>
            ))}
            {pro.clients.map((c, i) => (
              <article key={i}>
                {c}
                <button
                  onClick={() => update((x) => x.pros[p].clients.splice(i, 1))}
                >
                  Remover contato
                </button>
              </article>
            ))}
            <Form
              label="Adicionar contato"
              save={(v) =>
                update((x) => x.pros[p].clients.push(v.name + " • " + v.dog))
              }
            >
              <Field title="Cliente fictício" k="name" />
              <Field title="Cão" k="dog" />
            </Form>
          </>
        );
      case "prochat":
        return chat();
      default:
        return agenda("pro");
    }
  }
  function administration() {
    const subs = pros.filter((t) => t.paid && t.active && t.approved).length;
    switch (page) {
      case "adminreceitas":
        return <Forecast active={subs} />;
      case "adminusers":
        return (
          <>
            <h2>Cadastros de tutores</h2>
            {users.map((t, i) => (
              <article key={i}>
                <strong>{t.name}</strong>
                <p>
                  {t.area} · {t.dogs.join(", ")}
                </p>
                <button
                  onClick={() =>
                    update((x) => {
                      x.users[i].active = !t.active;
                      if (u === i) x.logged = false;
                    })
                  }
                >
                  {t.active ? "Desativar" : "Ativar"}
                </button>
              </article>
            ))}
          </>
        );
      case "adminpros":
        return (
          <>
            <h2>Profissionais e assinaturas</h2>
            {pros
              .map((t, i) => (
                <article key={i}>
                  <strong>{t.name}</strong>
                  <small>
                    {t.approved ? "Aprovado" : "Pendente"} ·{" "}
                    {t.active ? "Ativo" : "Inativo"} · Plano{" "}
                    {t.paid ? "ativo" : "inativo"}
                  </small>
                  <div className="actions">
                    {!t.approved && (
                      <button
                        onClick={() =>
                          update((x) => (x.pros[i].approved = true))
                        }
                      >
                        Aprovar
                      </button>
                    )}
                    <button
                      onClick={() =>
                        update((x) => (x.pros[i].active = !t.active))
                      }
                    >
                      {t.active ? "Desativar" : "Ativar"}
                    </button>
                    <button
                      onClick={() => update((x) => (x.pros[i].paid = !t.paid))}
                    >
                      {t.paid ? "Pausar plano" : "Ativar plano"}
                    </button>
                  </div>
                </article>
              ))
              .reverse()}
          </>
        );
      case "adminreports":
        return (
          <>
            <h2>Denúncias</h2>
            {d.reports.map((r, i) => (
              <article key={i}>
                <strong>{pros[r.p].name}</strong>
                <p>{r.text}</p>
                <button
                  onClick={() => update((x) => (x.reports[i].done = !r.done))}
                >
                  {r.done ? "Reabrir" : "Resolver"}
                </button>
              </article>
            ))}
          </>
        );
      case "adminreviews":
        return (
          <>
            <h2>Moderar avaliações</h2>
            {d.reviews.map((r, i) => (
              <article key={i}>
                <b>
                  {users[r.u].name} → {pros[r.p].name} • ★ {r.stars}
                </b>
                <p>{r.text}</p>
                <button
                  onClick={() =>
                    update((x) => (x.reviews[i].visible = !r.visible))
                  }
                >
                  {r.visible ? "Ocultar" : "Mostrar"}
                </button>
              </article>
            ))}
          </>
        );
      case "adminagenda":
        return agenda("admin");
      default:
        return (
          <>
            <h2>Painel administrativo</h2>
            <p>Simulação local • acesso livre para testes</p>
            {stats([
              ["Usuários", users.length + pros.length],
              ["Tutores", users.length],
              ["Adestradores", pros.length],
              ["Assinaturas ativas", subs],
              ["Receita mensal simulada", money(subs * fee)],
              ["Agendamentos", bookings.length],
              ["Aguardando aprovação", pros.filter((t) => !t.approved).length],
              ["Denúncias abertas", d.reports.filter((r) => !r.done).length],
            ])}
            {link("adminreceitas", "Simulador e relatório de receitas")}
            {link("adminusers", "Cadastros de tutores")}
            {link("adminpros", "Profissionais e assinaturas")}
            {link("adminreports", "Denúncias")}
            {link("adminreviews", "Avaliações")}
            {link("adminagenda", "Agendamentos")}
          </>
        );
    }
  }
  function content() {
    if (page === "central")
      return logged ? <TutorHub d={d} update={update} route={route} /> : login;
    if (["proalunos", "proaluno"].includes(page))
      return <Students d={d} update={update} route={route} />;
    if (page === "academia")
      return logged ? <Academy d={d} route={route} update={update} /> : login;
    if (["evolucao", "diario"].includes(page))
      return logged ? <Progress d={d} route={route} update={update} /> : login;
    if (page === "mapa") {
      const listed = results.filter(
        (i) => !district || pros[i].area === district,
      );
      return (
        <>
          <CityMap
            counts={areas.map(
              (a) => results.filter((i) => pros[i].area === a).length,
            )}
            area={district}
            pick={pick}
          />
          {filtered && <button onClick={reset}>Limpar filtros da busca</button>}
          <h2>
            {district || "Toda a cidade"} · {listed.length}
          </h2>
          {!listed.length && (
            <p>Não há perfis nestes filtros. Escolha outro bairro.</p>
          )}
          {listed.map((i) => card(i))}
        </>
      );
    }
    if (page === "comparar") {
      const rows: [string, (i: number) => string][] = [
        ["Bairro", (i) => pros[i].area],
        ["A partir de", (i) => money(price(i))],
        [
          "Avaliação",
          (i) =>
            rating(i)
              ? rating(i).toFixed(1).replace(".", ",") +
                " ★ (" +
                reviews(i).length +
                ")"
              : "Sem nota",
        ],
        ["Experiência", (i) => pros[i].years + " anos"],
        ["Especialidades", (i) => pros[i].skills.join(" • ")],
        [
          "Serviços",
          (i) =>
            pros[i].services
              .map((s) => s.title + " " + money(s.price))
              .join(" • "),
        ],
        [
          "Próxima vaga",
          (i) =>
            available(i)[0] ? labelSlot(available(i)[0]) : "Sem horários",
        ],
      ];
      return (
        <>
          <h2>Comparar adestradores</h2>
          <p>Marque até três perfis na busca para comparar lado a lado.</p>
          {chosen.length > 0 && (
            <article className="comparison">
              <div className="columns">
                {chosen.map((i) => (
                  <div key={i}>
                    <Avatar i={i} />
                    <a href={"#perfil/" + i + "/comparar"}>{pros[i].name}</a>
                    <button
                      aria-label={"Remover " + pros[i].name}
                      onClick={() => toggle(i)}
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>
              {rows.map(([label, value]) => (
                <div key={label}>
                  <small>{label}</small>
                  <div className="columns">
                    {chosen.map((i) => (
                      <div key={i}>{value(i)}</div>
                    ))}
                  </div>
                </div>
              ))}
            </article>
          )}
          {link("", "Voltar à busca")}
          {chosen.length > 0 && (
            <button onClick={() => select([])}>Limpar comparação</button>
          )}
        </>
      );
    }
    if (page === "ideal") {
      if (!answers)
        return (
          <>
            <h2>Qual adestrador combina com seu cão?</h2>
            <p>Escolha as preferências para esta aula de demonstração.</p>
            <Quiz
              dogs={logged ? user.dogs : []}
              submit={(a) => {
                answer(a);
                window.scrollTo(0, 0);
              }}
            />
          </>
        );
      const a = answers;
      const matches = pros
        .map((_, i) => i)
        .filter(
          (i) =>
            live(i) &&
            pros[i].skills.includes(a.goal) &&
            price(i) <= ceiling(a.budget) &&
            available(i).some((s) => matchesPeriod(s, a.period)),
        )
        .sort(
          (i, j) =>
            Number(pros[j].area === a.area) - Number(pros[i].area === a.area) ||
            rating(j) - rating(i) ||
            price(i) - price(j),
        )
        .slice(0, 3);
      return (
        <>
          <h2>Recomendações para {a.dog}</h2>
          <p>
            {a.goal} • Preço: {a.budget} • Turno: {a.period}. Priorizamos o
            bairro preferido, depois a nota e o menor preço.
          </p>
          <button onClick={() => answer(null)}>Refazer questionário</button>
          {!matches.length && (
            <p>
              Nenhum perfil com vaga atende a todas as preferências. Experimente
              outro turno ou orçamento.
            </p>
          )}
          {matches.map((i) => (
            <div className="match" key={i}>
              <small>
                {pros[i].area === a.area ? "No bairro escolhido • " : ""}Vaga em{" "}
                {labelSlot(
                  available(i).find((s) => matchesPeriod(s, a.period))!,
                )}
              </small>
              {card(i)}
            </div>
          ))}
        </>
      );
    }
    if (page === "tutorial") return <Tutorial start={start} />;
    if (page === "dicas") return <Tips search={start} />;
    if (page === "ajuda")
      return (
        <>
          <Help />
          {link("planos", "Conheça os planos")}
          {link("assinatura", "Dúvidas sobre a assinatura")}
          {link("suporte", "Suporte")}
        </>
      );
    if (page === "planos") return <ComparePlans />;
    if (page === "anunciar") return <Intro />;
    if (page === "assinatura") return <FAQ />;
    if (page === "suporte") return <Support />;
    if (page === "perfil") return profile();
    if (work && !pro.active && page !== "pro" && page !== "proregistro")
      return <p>Perfil desativado.</p>;
    if (page === "legal") return <Legal />;
    if (admin) return administration();
    if (work) return professionalPage();
    if (page === "conta") return account();
    if (
      [
        "registro",
        "ajustes",
        "caes",
        "alertas",
        "mensagens",
        "chat",
        "agenda",
      ].includes(page)
    )
      return tutor();
    return (
      <article>
        <h2>Página não encontrada</h2>
        {link("", "Voltar ao início")}
      </article>
    );
  }
  const fallback =
    page === "assinatura"
      ? "planos"
      : page === "anunciar"
        ? "pro"
        : page === "suporte"
          ? "ajuda"
          : [
                "mapa",
                "tutorial",
                "dicas",
                "ideal",
                "comparar",
                "ajuda",
              ].includes(page)
            ? ""
            : page === "perfil"
              ? source
              : page === "chat"
                ? "perfil/" + id
                : page === "prochat"
                  ? "proclientes"
                  : admin && page !== "admin"
                    ? "admin"
                    : work && page !== "pro"
                      ? "pro"
                      : page === "conta" || page === "agenda" || page === "pro"
                        ? ""
                        : "conta";
  const back = trail.current.at(-2) ?? fallback;
  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href="#" onClick={reset}>
            <img
              style={{ borderRadius: "22%" }}
              src="./cao-v2-192.png"
              alt=""
            />
            AUAU<span>DESTROU</span>
          </a>
          <small>
            <MapPin size={18} />
            {city.label}
          </small>
          <button
            className="mode"
            aria-label={dark ? "Modo claro" : "Modo escuro"}
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a className="bell" aria-label="Notificações" href="#alertas">
            <Bell size={21} />
            {logged && d.alerts.some((a) => a.u === u) && <i />}
          </a>
        </div>
      </header>
      <main className="wrap" key={route} data-route={route}>
        <div className="beta">
          3.0 PREMIUM BETA • Perfis fictícios • Assinaturas e agendamentos
          simulados
        </div>
        {!page || saved ? (
          home()
        ) : (
          <section key={route}>
            <a href={"#" + (back || "")}>
              <ArrowLeft size={18} />
              Voltar
            </a>
            <Suspense
              fallback={
                <div role="status" className="waitAcademy">
                  <img src="./cao-v2-192.png" width="72" alt="" />
                  Carregando Academia Auau…
                </div>
              }
            >
              {content()}
            </Suspense>
          </section>
        )}
        <footer>
          <a href="#ajuda">
            <CircleHelp size={17} />
            Ajuda
          </a>
          <a href="/conheca.html">Divulgação e QR Code</a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://wa.me/?text=Conhe%C3%A7a%20o%20AUAUDESTROU%202.0%20BETA%20em%20Porto%20Alegre%21%20Compare%20perfis%20fict%C3%ADcios%20de%20adestradores%20e%20simule%20uma%20aula%20gratuitamente.%20https%3A%2F%2Fauaudestrouapp.vercel.app%2F"
          >
            Compartilhar pelo WhatsApp
          </a>
          <a href="#planos">Planos</a>
          <a href="#anunciar">Anunciar</a>
          <a href="#suporte">Suporte</a>
          <a href="#legal">Privacidade e termos</a>
          <a href="#admin">Administração</a>
        </footer>
      </main>
      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
      <nav>
        {["", "favoritos", "agenda", "pro", "conta"].map((s, i) => {
          const Icon = [House, Heart, CalendarDays, UserRoundPlus, UserRound][
            i
          ];
          return (
            <a
              href={"#" + s}
              key={s}
              aria-current={
                (s === "pro" ? work : page === s) ? "page" : undefined
              }
              onClick={() => {
                if (!s) reset();
                window.scrollTo(0, 0);
              }}
            >
              <Icon />
              {["Início", "Favoritos", "Agenda", "Adestrador", "Conta"][i]}
            </a>
          );
        })}
      </nav>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
