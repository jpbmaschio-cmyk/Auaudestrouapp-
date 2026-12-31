import { useState } from "react";
import {
  Award,
  ChevronRight,
  Medal,
  ChartNoAxesCombined,
  CalendarCheck,
} from "lucide-react";
import { day, dateLabel } from "./data";
import {
  summary,
  skillNames,
  levels,
  type RecordDog,
  type ViewProps,
} from "./training";
import { filterPersonal, Portrait } from "./Dogs";
export function TrainingForm({
  dog,
  save,
}: {
  dog: RecordDog;
  save: (skill: number, percent: number, note: string) => boolean;
}) {
  const [skill, choose] = useState(0),
    [error, warn] = useState("");
  return (
    <form
      className="dogform"
      onSubmit={(e) => {
        e.preventDefault();
        const f = e.currentTarget,
          v = new FormData(f),
          note = String(v.get("note")).trim();
        if (!note || filterPersonal({ note }))
          return warn("Escreva uma observação fictícia sem contatos pessoais.");
        if (save(skill, Number(v.get("percent")), note)) {
          warn("");
          f.querySelector("textarea")!.value = "";
        }
      }}
    >
      <label>
        Habilidade
        <select
          name="skill"
          value={skill}
          onChange={(e) => choose(+e.target.value)}
        >
          {skillNames.map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label>
        Progresso observado (%)
        <input
          name="percent"
          type="number"
          min="0"
          max="100"
          required
          key={skill}
          defaultValue={summary(dog, day()).values[skill]}
        />
      </label>
      <label>
        Observação do treino
        <textarea
          name="note"
          required
          maxLength={350}
          placeholder="Descreva o que funcionou e quando o cão quis descansar."
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="primary">Registrar evolução</button>
    </form>
  );
}
export function Charts({ dog, name }: { dog: RecordDog; name: string }) {
  const [index, select] = useState(0);
  const m = summary(dog, day()),
    entries = dog.entries.filter((e) => e.skill === index),
    points = entries.slice(0, 8).reverse();
  return (
    <article className="chart">
      <small>RELATÓRIO INDIVIDUAL • {name}</small>
      <h2>Progresso por habilidade</h2>
      <p>
        Selecione uma habilidade para ver os últimos oito registros. As
        porcentagens são estimativas de treino.
      </p>
      {m.values.map((n, i) => (
        <button
          key={i}
          className="meter"
          aria-pressed={index === i}
          onClick={() => select(i)}
        >
          <span>{skillNames[i]}</span>
          <span className="track">
            <i style={{ width: n + "%" }} />
          </span>
          <b>{n}%</b>
        </button>
      ))}
      <h3>
        {skillNames[index]} • {entries.length} registros
      </h3>
      {points.length ? (
        <>
          <div className="bars">
            {points.map((v, i) => (
              <div key={i}>
                <b>{v.percent}%</b>
                <i style={{ height: 4 + v.percent }} />
                <small>{dateLabel(v.date).slice(0, 5)}</small>
              </div>
            ))}
          </div>
          <p>
            Do primeiro ao último registro: {entries.at(-1)?.percent}% →{" "}
            {entries[0].percent}%.
          </p>
        </>
      ) : (
        <p>
          Sem registros nesta habilidade. Registre um treino para iniciar a
          curva de evolução.
        </p>
      )}
      <h3>Habilidades com 100% no último registro</h3>
      <p>
        {skillNames.filter((_, i) => m.values[i] === 100).join(", ") ||
          "Nenhuma por enquanto."}
      </p>
    </article>
  );
}
export function Journal({ dog }: { dog: RecordDog }) {
  return (
    <>
      <h2>Histórico de atividades</h2>
      {!dog.entries.length && <p>Ainda não há treinos registrados.</p>}
      {dog.entries.map((e, i) => (
        <article key={i}>
          <small>
            {dateLabel(e.date)} •{" "}
            {e.coach !== undefined
              ? "Adestrador"
              : e.activity !== undefined
                ? "Academia Auau"
                : "Tutor"}
          </small>
          <strong>
            {skillNames[e.skill]} • {e.percent}%
          </strong>
          <p>{e.note}</p>
        </article>
      ))}
    </>
  );
}
export function DogHead({ d, route }: { d: ViewProps["d"]; route: string }) {
  const [page, arg] = route.split("/"),
    t = d.users[d.u],
    i = +arg || 0;
  return (
    <div className="portrait doghead">
      <Portrait value={t.profiles[i].photo} />
      <label>
        Cão selecionado
        <select
          aria-label="Cão selecionado"
          value={i}
          onChange={(e) => (location.hash = page + "/" + e.target.value)}
        >
          {t.dogs.map((name, j) => (
            <option key={j} value={j}>
              {name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
export function Progress({ d, update, route }: ViewProps) {
  const [page, arg] = route.split("/"),
    i = +arg || 0,
    { u } = d,
    t = d.users[u],
    dog = t.profiles[i],
    name = t.dogs[i];
  if (!dog) return <a href="#caes">Cadastre um cão para começar</a>;
  const m = summary(dog, day());
  return (
    <>
      <DogHead d={d} route={route} />
      {page === "diario" ? (
        <>
          <h2>Diário de treinamento</h2>
          <TrainingForm
            dog={dog}
            save={(skill, percent, note) =>
              update(
                (x) =>
                  x.users[u].profiles[i].entries.unshift({
                    date: day(),
                    skill,
                    percent,
                    note,
                  }),
                "Treino registrado",
              )
            }
          />
          <a href={"#evolucao/" + i}>
            Ver evolução <ChevronRight />
          </a>
          <Journal dog={dog} />
        </>
      ) : (
        <>
          <div className="premiumSummary">
            <small>NÍVEL • {levels[m.level]}</small>
            <h2>{name} em evolução</h2>
            <div className="numbers">
              <div>
                <ChartNoAxesCombined />
                {m.count}/50<small>Atividades</small>
              </div>
              <div>
                <Medal />
                {m.awards.filter((a) => a.won).length}/30<small>Medalhas</small>
              </div>
              <div>
                <CalendarCheck />
                {m.weekly}/{dog.weekly}
                <small>Semana</small>
              </div>
            </div>
          </div>
          <a className="view" href={"#academia/" + i}>
            Academia Auau <ChevronRight />
          </a>
          <a className="view" href={"#diario/" + i}>
            Registrar treino no diário <ChevronRight />
          </a>
          <article>
            <h3>Meta semanal</h3>
            <p>
              {m.weekly >= dog.weekly
                ? "Meta alcançada! Respeite as pausas."
                : "Cada registro de treino conta de segunda a domingo."}
            </p>
            <progress value={Math.min(m.weekly, dog.weekly)} max={dog.weekly} />
            <label>
              Registros por semana
              <select
                value={dog.weekly}
                onChange={(e) => {
                  const n = +e.target.value;
                  update(
                    (x) => (x.users[u].profiles[i].weekly = n),
                    "Meta salva",
                  );
                }}
              >
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </article>
          <Charts dog={dog} name={name} />
          <h2>Conquistas</h2>
          <div className="medals">
            {m.awards.map((a) => (
              <details className={a.won ? "won" : ""} key={a.name}>
                <summary>
                  <Award />
                  {a.name}
                </summary>
                <small>
                  {a.won ? "Conquistada" : "Pendente"} • {a.rule}
                </small>
              </details>
            ))}
          </div>
          <h2>Certificados demonstrativos</h2>
          <p>
            Complete as dez atividades de cada nível para liberar o certificado.
            Sem validade profissional.
          </p>
          {levels.map((s, j) =>
            m.totals[j] === 10 ? (
              <article key={s} className="certificate">
                <Award size={42} />
                <small>AUAUDESTROU • ACADEMIA AUAU</small>
                <h2>Certificado de conclusão</h2>
                <strong>
                  {name} • {s}
                </strong>
                <p>
                  10 atividades concluídas •{" "}
                  {dateLabel(
                    dog.entries.find(
                      (e) =>
                        e.activity !== undefined &&
                        Math.floor(e.activity / 10) === j &&
                        e.stage === 3,
                    )!.date,
                  )}{" "}
                  • Demonstração
                </p>
                <button
                  onClick={() => {
                    document
                      .querySelectorAll(".printing")
                      .forEach((v) => v.classList.remove("printing"));
                    document
                      .getElementById("cert" + j)
                      ?.closest("article")
                      ?.classList.add("printing");
                    window.print();
                  }}
                  id={"cert" + j}
                >
                  Imprimir certificado
                </button>
              </article>
            ) : (
              <small key={s}>
                {s} • {m.totals[j]}/10
              </small>
            ),
          )}
          <Journal dog={dog} />
        </>
      )}
    </>
  );
}
