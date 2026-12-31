import { profile, summary, access } from "./training.ts";
import assert from "node:assert/strict";
const dog = profile();
const today = "2026-12-31";
assert.equal(summary(dog, today).awards.filter((a) => a.won).length, 0);
for (let i = 0; i < 50; i++) {
  const date = new Date(Date.UTC(2026, 11, 31 - i)).toISOString().slice(0, 10);
  for (let stage = 1; stage <= 3; stage++) {
    dog.entries.unshift({
      date,
      stage,
      skill: i % 10,
      percent: 0,
      note: "Treino",
      activity: i,
    });
    const m = summary(dog, today);
    assert.equal(m.count, i + Number(stage === 3));
    assert.equal(m.level, Math.min(4, Math.floor(m.count / 10)));
    assert.equal(m.values[i % 10], 0);
  }
}
assert.equal(summary(dog, today).weekly, 4);
for (let skill = 0; skill < 10; skill++)
  dog.entries.unshift({ date: today, skill, percent: 100, note: "Observação" });
const result = summary(dog, today);
assert.deepEqual(result.totals, [10, 10, 10, 10, 10]);
assert.equal(result.awards.filter((a) => a.won).length, 30);
assert.equal(summary(profile(), today).weekly, 0);
assert.deepEqual(
  access({
    logged: false,
    users: [],
    pros: [{ active: true, approved: false }],
    p: 0,
  }),
  { coach: false, tutor: false },
);
console.log(
  "150 etapas, 5 níveis, 30 medalhas, meta semanal, isolamento dos perfis e acesso OK",
);
