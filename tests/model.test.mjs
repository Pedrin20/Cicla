import test from "node:test";
import assert from "node:assert/strict";
import {
  cycle,
  demo,
  pattern,
  shift,
  changeMonth,
  summary,
} from "../src/model.ts";

const today = "2026-12-15";
const { days } = demo(today);
test("datas civis em viradas de mês e ano bissexto", () => {
  assert.equal(shift("2024-03-01", -1), "2024-02-29");
  assert.equal(changeMonth("2025-01-31", -1), "2024-12-01");
});
test("não prevê sem início e ignora registros posteriores à seleção", () => {
  assert.equal(cycle({}, today).next, undefined);
  assert.equal(cycle(days, shift(today, -98)).day, 0);
});
test("usa referência somente antes do segundo início", () => {
  const first = cycle({ [today]: { flow: ["Início"] } }, today);
  assert.equal(first.day, 1);
  assert.equal(first.next, "2027-01-12");
  const c = cycle(days, today);
  assert.deepEqual(c.lengths, [28, 29, 28]);
  assert.equal(c.day, 13);
  assert.equal(c.ovulation, "2026-12-17");
});
test("conta dias por campo e preserva sintomas simultâneos", () => {
  const stats = summary({
    a: { symptoms: ["Acne", "Inchaço"] },
    b: { sleep: ["Bom"] },
  });
  assert.equal(stats[0].total, 1);
  assert.equal(stats[0].counts.length, 2);
});
test("padrão exige repetição em ciclos distintos", () => {
  const { starts } = cycle(days, today);
  assert.match(pattern(days, starts), /Dor de cabeça.*3 de 3 ciclos/);
  assert.equal(pattern(days, starts.slice(-2)), undefined);
});
