import test from "node:test";
import assert from "node:assert/strict";

await import("../js/score.js");
await import("../js/bank.js");
await import("../js/meta.js");

const S = globalThis.INFOScore;
const Qs = globalThis.INFO_QUESTIONS;
const M = globalThis.INFOMeta;

test("partial credit is 0.5 per position or pair", () => {
  const order = {
    type: "order",
    items: ["a", "b", "c", "d"]
  };
  assert.deepEqual(S.scoreQuestion(order, ["a", "c", "b", "d"]), {
    earned: 1, max: 2, parts: [true, false, false, true]
  });
  assert.equal(S.scoreQuestion(order, ["a", "b", "c", "d"]).earned, 2);
  assert.equal(S.scoreQuestion(order, []).earned, 0);
  const match = { type: "match", pairs: [["L1", "R1"], ["L2", "R2"], ["L3", "R3"], ["L4", "R4"]] };
  assert.equal(S.scoreQuestion(match, { L1: "R1", L2: "no", L3: "R3", L4: "R4" }).earned, 1.5);
  assert.equal(S.scoreQuestion({ type: "mcq", answer: "yes" }, "yes").earned, 1);
  assert.equal(S.scoreQuestion({ type: "mcq", answer: "yes" }, "no").earned, 0);
});

test("prepared order scores against the correct sequence", () => {
  const q = Qs.find((item) => item.type === "order");
  const prepared = S.prepareQuestion(q, S.mulberry32(1));
  assert.equal(S.scoreQuestion(prepared, prepared.correct).earned, 2);
  assert.ok(prepared.items.join() !== prepared.correct.join());
});

test("mock draws the real format with no cloud wording", () => {
  const banned = /cloud computing|\biaas\b|\bpaas\b|\bsaas\b|load balancer|\bcdn\b|horizontal scaling/i;
  assert.equal(Qs.some((q) => banned.test(JSON.stringify(q))), false);
  for (let i = 0; i < 25; i++) {
    const drawn = S.drawMock(Qs, 1000 + i);
    assert.equal(drawn.questions.length, 80);
    const types = { mcq: 0, order: 0, match: 0 };
    const weeks = {};
    const ids = new Set();
    drawn.questions.forEach((q) => {
      types[q.type] += 1;
      weeks[q.week] = (weeks[q.week] || 0) + 1;
      ids.add(q.id);
      assert.equal(banned.test(JSON.stringify(q)), false);
    });
    assert.equal(types.mcq, 50);
    assert.equal(types.order, 15);
    assert.equal(types.match, 15);
    assert.equal(weeks.w8, 13);
    assert.equal(weeks.w9, 13);
    assert.equal(weeks.w10, 14);
    assert.equal(weeks.w11, 16);
    assert.equal(weeks.w12, 12);
    assert.equal(weeks.w13, 12);
    assert.equal(ids.size, 80);
    const max = S.addMarks(drawn.questions.map((q) => S.marksFor(q.type)));
    assert.equal(max, 110);
  }
});

test("week banks can fill a mock", () => {
  M.WEEKS.forEach((w) => {
    const n = Qs.filter((q) => q.week === w.id).length;
    assert.ok(n >= 40, w.id + " has " + n);
  });
});

test("mock prefers high priority and keeps that tier first", () => {
  const drawn = S.drawMock(Qs, 42);
  let seenMedium = false;
  drawn.questions.forEach((q) => {
    if (q.priority === "medium") seenMedium = true;
    if (seenMedium && q.priority === "high") {
      throw new Error("high question after a medium one");
    }
  });
  const high = drawn.questions.filter((q) => q.priority === "high").length;
  assert.ok(high >= 60, "expected mostly high-priority questions, got " + high);
});

test("scenario questions stay in the scored pool", () => {
  const scenario = Qs.filter((q) => q.scenario);
  assert.ok(scenario.length >= 100);
  const weeks = {};
  scenario.forEach((q) => {
    weeks[q.week] = (weeks[q.week] || 0) + 1;
    assert.equal(q.priority, "high");
    assert.ok(q.subtopic);
    assert.ok(["mcq", "order", "match"].includes(q.type));
    const prepared = S.prepareQuestion(q, S.mulberry32(3));
    assert.equal(prepared.scenario, true);
    assert.equal(prepared.subtopic, q.topic);
  });
  ["w8", "w9", "w10", "w11", "w12", "w13"].forEach((id) => {
    assert.ok(weeks[id] >= 15, id + " has " + weeks[id]);
  });
  assert.ok(weeks.w10 > weeks.w8);
  assert.ok(weeks.w11 > weeks.w10);
});

test("exam start is 8:00 America/Toronto on 18 Dec 2026", () => {
  assert.equal(S.examStart().toISOString(), "2026-12-18T13:00:00.000Z");
});
