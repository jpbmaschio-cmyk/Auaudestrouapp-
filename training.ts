import type { State } from "./data";
export type Entry = {
  date: string;
  skill: number;
  percent: number;
  note: string;
  coach?: number;
  activity?: number;
  stage?: number;
};
export type Plan = {
  coach: number;
  skill: number;
  goal: string;
  action: string;
  date: string;
  done: boolean;
};
export const skillNames = [
  "Atenção",
  "Comunicação",
  "Autocontrole",
  "Passeio",
  "Relaxamento",
  "Socialização",
  "Olfato",
  "Cooperação",
  "Confiança",
  "Autonomia",
];
export const levels = [
  "Iniciante",
  "Básico",
  "Intermediário",
  "Avançado",
  "Especialista",
];
export function profile() {
  return {
    photo: "",
    breed: "",
    age: "",
    size: "",
    traits: "",
    behavior: "",
    background: "",
    learned: "",
    goal: "",
    weekly: 3,
    entries: [] as Entry[],
    plans: [] as Plan[],
    coaches: [] as number[],
  };
}
export type RecordDog = ReturnType<typeof profile>;
export type Update = (fn: (x: State) => void, msg?: string) => boolean;
export interface ViewProps {
  d: State;
  update: Update;
  route: string;
}
export function access(d: State) {
  return {
    tutor: d.logged && !!d.users[d.u]?.active,
    coach: !!d.pros[d.p]?.active && d.pros[d.p].approved,
  };
}
export function dogHistory(d: State, u: number, i: number) {
  return d.bookings
    .filter((b) => b.u === u && b.dog === d.users[u].dogs[i])
    .sort((a, b) => b.slot.localeCompare(a.slot));
}
export function summary(dog: RecordDog, today: string) {
  const monday = new Date(today + "T00:00:00Z");
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  const start = monday.toISOString().slice(0, 10);
  const weekly = dog.entries.filter(
    (e) =>
      (e.activity === undefined || e.stage === 2) &&
      e.date >= start &&
      e.date <= today,
  ).length;
  const values = skillNames.map(
    (_, i) => dog.entries.find((e) => e.skill === i)?.percent ?? 0,
  );
  const progress = Array.from(
    { length: 50 },
    (_, i) => dog.entries.find((e) => e.activity === i)?.stage ?? 0,
  );
  const totals = levels.map(
    (_, j) => progress.slice(j * 10, j * 10 + 10).filter((s) => s === 3).length,
  );
  const count = totals.reduce((s, v) => s + v, 0);
  const level = Math.min(
    4,
    totals.findIndex((v) => v < 10) === -1
      ? 4
      : totals.findIndex((v) => v < 10),
  );
  const awards = [
    ...skillNames.map((name, i) => ({
      name,
      rule: "Alcançar 100% em " + name,
      won: dog.entries.some((e) => e.skill === i && e.percent === 100),
    })),
    ...levels.map((name, i) => ({
      name,
      rule: "Concluir as 10 atividades deste nível",
      won: totals[i] === 10,
    })),
    ...[1, 3, 5, 10, 15, 20, 25, 30, 40, 50].map((n) => ({
      name: n === 1 ? "Primeira atividade" : n + " atividades",
      rule: "Concluir " + n + " na academia",
      won: count >= n,
    })),
    ...[1, 3, 7, 14, 30].map((n) => ({
      name: n === 1 ? "Primeiro dia" : n + " dias",
      rule: "Treinar em " + n + " dia(s) diferentes",
      won: new Set(dog.entries.map((e) => e.date)).size >= n,
    })),
  ];
  return { weekly, values, progress, totals, count, level, awards };
}
