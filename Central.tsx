import { useState } from "react";
import { day, dateLabel } from "./data";
import {
  access,
  dogHistory,
  skillNames,
  summary,
  type ViewProps,
  type RecordDog,
} from "./training";
import { Charts, DogHead, TrainingForm } from "./Progress";
import { filterPersonal } from "./Dogs";
function link(path: string, title: string) {
  return (
    <a className="view" href={"#" + path}>
      {title} →
    </a>
  );
}
function Plans({
  dog,
  change,
}: {
  dog: RecordDog;
  change?: (j: number) => void;
}) {
  return (
    <>
      <h2>Planos de treinamento</h2>
      {!dog.plans.length && <p>Nenhum plano registrado.</p>}
      {dog.plans.map((a, j) => (
        <article key={j}>
          <small>
            {skillNames[a.skill]} · {dateLabel(a.date)} ·{" "}
            {a.done ? "Concluído" : "Em andamento"}
          </small>
          <h3>{a.goal}</h3>
          <p>{a.action}</p>
          {change && (
            <button onClick={() => change(j)}>
              {a.done ? "Reabrir" : "Concluir plano"}
            </button>
          )}
        </article>
      ))}
    </>
  );
}
export function Students({ d, route, update }: ViewProps) {
  const [error, warn] = useState("");
  const { p } = d;
  if (!access(d).coach)
    return link("pro", "Selecionar profissional ativo e aprovado");
  const all = d.users.flatMap((t, u) =>
    t.active
      ? t.profiles.map((dog, i) => ({
          u,
          i,
          dog,
          name: t.dogs[i],
          owner: t.name,
          history: dogHistory(d, u, i).filter((b) => b.p === p),
          path: "proaluno/" + u + "/" + i,
        }))
      : [],
  );
  const students = all.filter(
    (s) =>
      s.dog.coaches.includes(p) ||
      s.history.some((b) => b.status !== "Cancelada"),
  );
  const current = students.find((s) => s.path === route);
  if (!current)
    return (
      <>
        <small>{d.pros[p].name} · Demonstração</small>
        <h1>Meus alunos</h1>
        <div className="premiumSummary">
          <h2>{students.length} alunos</h2>
          {students.reduce(
            (n, s) =>
              n + s.history.filter((b) => b.status === "Concluída").length,
            0,
          )}{" "}
          aulas concluídas ·{" "}
          {students.reduce(
            (n, s) =>
              n + s.dog.plans.filter((a) => a.coach === p && !a.done).length,
            0,
          )}{" "}
          planos ativos
        </div>
        {link("proagenda", "Agenda de aulas")}
        {link("procal", "Disponibilidade")}
        {students.map((s) => (
          <article key={s.path}>
            {link(s.path, s.name + " · " + s.owner)}
            {!s.history.some((b) => b.status !== "Cancelada") && (
              <button
                onClick={() =>
                  update((x) => {
                    x.users[s.u].profiles[s.i].coaches = s.dog.coaches.filter(
                      (n) => n !== p,
                    );
                  })
                }
              >
                Desvincular aluno
              </button>
            )}
          </article>
        ))}
        <details>
          <summary>Vincular outro aluno</summary>
          {all
            .filter((s) => !students.includes(s))
            .map((s) => (
              <button
                key={s.path}
                onClick={() =>
                  update((x) => {
                    x.users[s.u].profiles[s.i].coaches.push(p);
                  })
                }
              >
                {s.name} · {s.owner}
              </button>
            ))}
          <p>Alunos com aulas são vinculados automaticamente.</p>
        </details>
      </>
    );
  const { u, i, dog, name, history } = current;
  function edit(fn: (v: RecordDog) => void, text: string) {
    return update((x) => {
      fn(x.users[u].profiles[i]);
      x.alerts.unshift({ u, text: name + " · " + text, read: false });
    }, text);
  }
  const own = {
    ...dog,
    plans: dog.plans.filter((a) => a.coach === p),
    entries: dog.entries.filter((e) => e.coach === p),
  };
  return (
    <>
      {link("proalunos", "Meus alunos")}
      <h1>{name}</h1>
      <p>{dog.goal || "Objetivo a combinar"}</p>
      <Plans
        dog={own}
        change={(j) =>
          edit((v) => {
            const a = v.plans[dog.plans.indexOf(own.plans[j])];
            a.done = !a.done;
          }, "Plano atualizado")
        }
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget,
            f = new FormData(form),
            goal = String(f.get("goal")).trim(),
            action = String(f.get("action")).trim(),
            date = String(f.get("date"));
          if (
            !goal ||
            !action ||
            filterPersonal({ goal, action }) ||
            date < day()
          )
            return warn(
              "Confira os campos e use apenas dados fictícios sem contatos.",
            );
          if (
            edit(
              (v) =>
                v.plans.unshift({
                  coach: p,
                  goal,
                  action,
                  date,
                  skill: Number(f.get("skill")),
                  done: false,
                }),
              "Plano criado",
            )
          ) {
            form.reset();
            warn("");
          }
        }}
      >
        <h3>Novo plano</h3>
        <label>
          Habilidade
          <select name="skill">
            {skillNames.map((s, k) => (
              <option key={s} value={k}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Objetivo
          <input name="goal" required maxLength={80} />
        </label>
        <label>
          Prática com reforço positivo
          <textarea name="action" required maxLength={350} />
        </label>
        <label>
          Revisão
          <input
            name="date"
            type="date"
            defaultValue={day()}
            min={day()}
            required
          />
        </label>
        <p role="alert">{error}</p>
        <button>Criar plano</button>
      </form>
      <TrainingForm
        dog={dog}
        save={(skill, percent, note) =>
          edit(
            (v) =>
              v.entries.unshift({
                date: day(),
                skill,
                percent,
                note,
                coach: p,
              }),
            "Evolução registrada",
          )
        }
      />
      <Charts dog={own} name={name} />
      <h2>Atendimentos e registros</h2>
      {own.entries.map((e, j) => (
        <article key={j}>
          {dateLabel(e.date)} · {skillNames[e.skill]} · {e.percent}%
          <p>{e.note}</p>
        </article>
      ))}
      {history.map((b, j) => (
        <article key={j}>
          {b.slot} · {b.service} · {b.status}
        </article>
      ))}
    </>
  );
}
export function TutorHub({ d, route }: ViewProps) {
  const i = Number(route.split("/")[1] ?? 0),
    t = d.users[d.u],
    dog = t.profiles[i];
  if (!dog) return link("caes", "Escolher ou cadastrar um cão");
  const m = summary(dog, day()),
    next = dogHistory(d, d.u, i)
      .filter((b) => ["Confirmada", "Pendente"].includes(b.status))
      .pop();
  return (
    <>
      <h1>Central do tutor</h1>
      <DogHead d={d} route={route} />
      <div className="premiumSummary">
        <small>ESTA SEMANA</small>
        <h2>
          {m.weekly} de {dog.weekly} treinos
        </h2>
        <progress value={m.weekly} max={dog.weekly} />
        <p>
          {next
            ? "Aula · " +
              dateLabel(next.slot.slice(0, 10)) +
              " às " +
              next.slot.slice(11) +
              " · " +
              next.status
            : "Nenhuma aula pendente ou confirmada."}
        </p>
      </div>
      {link("agenda/" + i, "Aulas de " + t.dogs[i])}
      {link("academia/" + i, "Academia Auau")}
      {link("diario/" + i, "Diário de treinamento")}
      {link("evolucao/" + i, "Evolução e conquistas")}
      <Plans dog={dog} />
      <h2>Minha conta</h2>
      {link("caes", "Gerenciar cães")}
      {link(
        "alertas",
        "Notificações (" +
          d.alerts.filter((a) => !a.read && a.u === d.u).length +
          ")",
      )}
      {link("ideal", "Recomendar adestradores")}
      {link("favoritos", "Favoritos")}
      {link("comparar", "Comparar adestradores")}
    </>
  );
}
