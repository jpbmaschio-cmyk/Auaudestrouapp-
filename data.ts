import { profile, type RecordDog } from "./training";
export function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}
export function day(n = 0) {
  const d = new Date(Date.now() - 3 * 3600000);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export const dateLabel = (s: string) => s.split("-").reverse().join("/");
export type LocalState = {
  dogs: string[];
  profiles: RecordDog[];
  alerts: { text: string; read: boolean }[];
  revision: number;
};
export type State = LocalState;
// Somente uma implementação autenticada no servidor poderá fornecer este diretório.
export interface Directory {
  list(
    city: string,
  ): Promise<
    ReadonlyArray<{
      id: string;
      name: string;
      area: string;
      specialties: string[];
    }>
  >;
}
export const directory: Directory = {
  async list() {
    return [];
  },
};
export const key = "auau.academia.v1";
export function migrate(raw: string | null): State {
  const result: State = { dogs: [], profiles: [], alerts: [], revision: 0 };
  if (!raw) return result;
  const old = JSON.parse(raw);
  for (const [u, user] of old.users.entries()) {
    for (const [i, name] of user.dogs.entries()) {
      const dog = { ...profile(), ...user.profiles?.[i] };
      if (
        i === 0 &&
        name === ["Pipoca", "Chico", "Amora"][u] &&
        dog.weekly === 3 &&
        !dog.entries.length &&
        !dog.plans.length &&
        ![
          dog.photo,
          dog.breed,
          dog.age,
          dog.size,
          dog.traits,
          dog.behavior,
          dog.background,
          dog.learned,
          dog.goal,
        ].some(Boolean)
      )
        continue;
      let label = name,
        n = 2;
      while (result.dogs.some((x) => norm(x) === norm(label)))
        label = name + " (" + n++ + ")";
      result.dogs.push(label);
      result.profiles.push({ ...dog, coaches: [] });
    }
  }
  return result;
}
export const repository = {
  load(): State {
    const raw = localStorage.getItem(key);
    const d: State = raw
      ? JSON.parse(raw)
      : migrate(localStorage.getItem("auau.poa.beta1"));
    if (
      !Array.isArray(d.dogs) ||
      d.dogs.length !== d.profiles.length ||
      !Array.isArray(d.alerts) ||
      d.profiles.some((v) => !Array.isArray(v.entries))
    )
      throw Error();
    return d;
  },
  save(d: State) {
    const current = localStorage.getItem(key);
    if (current && JSON.parse(current).revision !== d.revision)
      throw Error("conflict");
    d.revision++;
    localStorage.setItem(key, JSON.stringify(d));
  },
};
