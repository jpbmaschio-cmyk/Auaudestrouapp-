import { day, norm } from "./data";
import { summary, type RecordDog } from "./training";
const clues = [
  /atenc|olh|foco|nome/,
  /comunic|sinal|vem|chamad|comando/,
  /control|esper|pul|sent|fica|ansied|latid/,
  /pass|guia|pux|rua|andar/,
  /calm|relax|descans|tapete|agit|deita/,
  /social|visit|pessoas|cachorr|reag/,
  /olfat|farej|busc|cheir/,
  /cooper|escov|cuidad|toque|banho/,
  /confi|medo|inseg|barulh/,
  /autonom|sozinh|escolh/,
];
export function plan(dog: RecordDog) {
  const m = summary(dog, day()),
    young = +dog.age < 1,
    senior = +dog.age >= 8;
  const score = (s: number) =>
    (clues[s].test(norm(dog.goal)) ? 10 : 0) +
    (clues[s].test(norm(dog.behavior)) ? 6 : 0) -
    (clues[s].test(norm(dog.learned)) ? 5 : 0) +
    ((young && [0, 5, 8].includes(s)) || (senior && [4, 6, 7].includes(s))
      ? 3
      : 0) -
    m.values[s] / 25;
  let level = Math.max(dog.level, m.level);
  while (level < 4 && m.totals[level] === 10) level++;
  const pool = clues
    .map((_, s) => {
      let j = level * 10 + s;
      while (j < 50 && m.progress[j] === 3) j += 10;
      return j >= 50 ? level * 10 + s : j;
    })
    .sort((a, b) => score(b % 10) - score(a % 10));
  const offset = Math.max(
    0,
    Math.round((Date.parse(day()) - Date.parse(dog.start || day())) / 86400000),
  );
  return Array.from({ length: 7 }, (_, n) => ({
    date: day(n),
    id: pool[(n + offset) % 7],
  }));
}
