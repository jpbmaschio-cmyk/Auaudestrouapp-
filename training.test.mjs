import { profile, summary } from "./training.ts";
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
console.log("150 etapas e 30 medalhas OK");

// Carrega os módulos TypeScript com as mesmas regras de resolução do aplicativo.
const { createServer } = await import("vite");
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { plan } = await server.ssrLoadModule("/plan.ts");
  const d = { ...profile(), age: "4", level: 1, goal: "Passear de guia" };
  assert.equal(plan(d)[0].id, 13);
  assert.deepEqual(plan(d), plan({ ...d, breed: "Poodle" }));
  const simple = { ...d, goal: "" };
  assert.equal(plan({ ...simple, age: "11" })[0].id, 14);
  assert.equal(plan({ ...simple, learned: "Atenção" })[0].id, 11);
  assert.equal(plan({ ...simple, behavior: "Medo" })[0].id, 18);
  console.log("Recomendações por perfil OK");
} finally {
  await server.close();
}
