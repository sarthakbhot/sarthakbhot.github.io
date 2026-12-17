import assert from "node:assert/strict";
import { test } from "node:test";
import {
  AUTO_DROP_SLACK_CENTS,
  BIG_BILLS,
  DENOMS,
  LOW_LOOSE,
  TARGET_CENTS,
  bigBillCents,
  equationText,
  formatMoney,
  isLowCoin,
  lowCoinIds,
  planCashout,
  tillCents,
} from "../../cashout/plan.js";

const COIN_IDS = ["c5", "c10", "c25", "c100", "c200"];
const CENT = Object.fromEntries(DENOMS.map((d) => [d.id, d.cents]));
const ROLL = Object.fromEntries(DENOMS.filter((d) => d.rollCents).map((d) => [d.id, d.rollCents]));

function loose(partial = {}) {
  return { b5: 0, c200: 0, c100: 0, c25: 0, c10: 0, c5: 0, ...partial };
}

function sealed(partial = {}) {
  return { c200: 0, c100: 0, c25: 0, c10: 0, c5: 0, ...partial };
}

function looseMap(drop) {
  const m = {};
  for (const it of drop) if (it.kind !== "roll") m[it.id] = it.qty;
  return m;
}

function rollMap(drop) {
  const m = {};
  for (const it of drop) if (it.kind === "roll") m[it.id] = it.qty;
  return m;
}

function loanMap(plan) {
  const m = {};
  for (const it of plan.loanRolls) if (it.qty > 0) m[it.id] = it.qty;
  return m;
}

function assertInvariant(plan) {
  assert.equal(plan.tillCents - plan.dropCents + plan.loanCents, TARGET_CENTS);
  assert.equal(plan.loanCents, plan.shortfallCents + plan.dropCents);
}

function assertWithinTill(plan) {
  for (const it of plan.drop) {
    assert.ok(it.qty > 0);
    assert.equal(it.cents, it.qty * (it.kind === "roll" ? ROLL[it.id] : CENT[it.id]));
    const held = it.kind === "roll" ? plan.unopened[it.id] : plan.counts[it.id];
    assert.ok(it.qty <= held, `${it.kind} ${it.id}`);
  }
  const dropSum = plan.drop.reduce((s, it) => s + it.cents, 0);
  assert.equal(dropSum, plan.dropCents);
  let rollCents = 0;
  for (const it of plan.loanRolls) {
    assert.ok(COIN_IDS.includes(it.id));
    assert.equal(it.cents, it.qty * ROLL[it.id]);
    rollCents += it.cents;
    assert.ok(it.qty === 0 || it.qty === 1, `${it.id} roll qty ${it.qty}`);
  }
  assert.equal(plan.loanBills.cents, plan.loanBills.qty * 500);
  assert.equal(plan.loanCents, rollCents + plan.loanBills.cents);
  for (const it of plan.drop) assert.notEqual(BIG_BILLS.some((b) => b.id === it.id), true);
}

test("money and low-coin helpers", () => {
  assert.equal(formatMoney(0), "$0.00");
  assert.equal(formatMoney(5), "$0.05");
  assert.equal(formatMoney(200), "$2.00");
  assert.equal(formatMoney(18635), "$186.35");
  assert.equal(formatMoney(20000), "$200.00");
  assert.equal(formatMoney(199950), "$1,999.50");
  assert.equal(LOW_LOOSE, 15);
  assert.equal(AUTO_DROP_SLACK_CENTS, 1000);
  assert.equal(isLowCoin(0, 0), true);
  assert.equal(isLowCoin(14, 0), true);
  assert.equal(isLowCoin(15, 0), false);
  assert.equal(isLowCoin(0, 1), false);
  assert.equal(isLowCoin(4, 2), false);
  assert.deepEqual(
    lowCoinIds(loose({ c200: 3, c100: 3, c25: 3, c10: 0, c5: 2 }), sealed()),
    ["c10", "c5", "c25", "c100", "c200"]
  );
  assert.deepEqual(
    lowCoinIds(loose({ c200: 15, c100: 15, c25: 15, c10: 0, c5: 0 }), sealed({ c5: 1 })),
    ["c10"]
  );
  assert.equal(bigBillCents({ b10: 1, b20: 2, b50: 0, b100: 1 }), 15000);
});

test("exact $200 drops nothing and loans nothing", () => {
  const counts = loose({ b5: 29, c200: 15, c100: 19, c25: 15, c10: 15, c5: 15 });
  assert.equal(tillCents(counts, sealed()), 20000);
  const plan = planCashout({ counts });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, "exact");
  assert.equal(plan.dropCents, 0);
  assert.equal(plan.loanCents, 0);
  assert.deepEqual(plan.drop, []);
  assert.deepEqual(loanMap(plan), {});
  assert.equal(plan.loanBills.qty, 0);
  assert.equal(plan.lowIds.length, 0);
  assertInvariant(plan);
  assert.equal(equationText(plan), "Till $200.00 − Drop $0.00 + Loan $0.00 = $200.00 ✓");
});

test("over $200 never loans and prefers large plenty coins", () => {
  const counts = loose({ b5: 31, c200: 15, c100: 19, c25: 15, c10: 15, c5: 15 });
  assert.equal(tillCents(counts, sealed()), 21000);
  const plan = planCashout({ counts });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, "over");
  assert.equal(plan.loanCents, 0);
  assert.equal(plan.loanBills.qty, 0);
  assert.deepEqual(loanMap(plan), {});
  assert.equal(plan.dropCents, 1000);
  assert.deepEqual(looseMap(plan.drop), { c200: 5 });
  assert.deepEqual(rollMap(plan.drop), {});
  assertInvariant(plan);
  assertWithinTill(plan);
});

test("over $200 avoids low coins and uses a $5 only when coins cannot", () => {
  const avoid = loose({ b5: 38, c200: 4, c10: 40, c5: 0 });
  assert.equal(tillCents(avoid, sealed()), 20200);
  const spared = planCashout({ counts: avoid });
  assert.equal(spared.status, "over");
  assert.equal(spared.loanCents, 0);
  assert.deepEqual(looseMap(spared.drop), { c10: 20 });
  assert.equal(spared.drop.some((it) => it.id === "c200" || it.id === "c5" || it.id === "b5"), false);
  assertInvariant(spared);

  const bills = loose({ b5: 37, c200: 10 });
  assert.equal(tillCents(bills, sealed()), 20500);
  const forced = planCashout({ counts: bills });
  assert.equal(forced.status, "over");
  assert.deepEqual(looseMap(forced.drop), { b5: 1 });
  assert.equal(forced.drop.some((it) => it.id === "c200"), false);
  assert.equal(forced.loanCents, 0);
  assertInvariant(forced);
});

test("under $200 with no low coins is $5 bills plus the smallest coin drop", () => {
  const counts = loose({ b5: 27, c200: 15, c100: 19, c25: 15, c10: 15, c5: 15 });
  assert.equal(tillCents(counts, sealed()), 19000);
  const plan = planCashout({ counts });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, "short");
  assert.deepEqual(plan.lowIds, []);
  assert.equal(plan.dropCents, 0);
  assert.deepEqual(loanMap(plan), {});
  assert.equal(plan.loanBills.qty, 2);
  assert.equal(plan.loanCents, 1000);
  assertInvariant(plan);

  const odd = loose({ b5: 31, c200: 4, c100: 19, c25: 15, c10: 15, c5: 15 });
  assert.equal(tillCents(odd, sealed()), 18800);
  const aligned = planCashout({ counts: odd });
  assert.deepEqual(aligned.lowIds, ["c200"]);
  assert.equal(aligned.dropCents, 300);
  assert.deepEqual(looseMap(aligned.drop), { c100: 3 });
  assert.deepEqual(loanMap(aligned), {});
  assert.equal(aligned.loanBills.qty, 3);
  assert.equal(aligned.loanCents, 1500);
  assertInvariant(aligned);
});

test("$185 short a nickel roll drops $2 and loans the roll plus $5 bills", () => {
  const counts = loose({ b5: 26, c200: 15, c100: 15, c25: 32, c10: 20, c5: 0 });
  assert.equal(tillCents(counts, sealed()), 18500);
  const plan = planCashout({ counts });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, "short");
  assert.deepEqual(plan.lowIds, ["c5"]);
  assert.equal(plan.dropCents, 200);
  assert.deepEqual(looseMap(plan.drop), { c200: 1 });
  assert.deepEqual(loanMap(plan), { c5: 1 });
  assert.equal(plan.loanBills.qty, 3);
  assert.equal(plan.loanCents, 1700);
  assert.equal(plan.loanRolls.find((r) => r.id === "c5").auto, true);
  assertInvariant(plan);
  assertWithinTill(plan);
  assert.equal(equationText(plan), "Till $185.00 − Drop $2.00 + Loan $17.00 = $200.00 ✓");
});

test("$186.35 out of nickels and dimes drops $3.35 and loans both rolls", () => {
  const counts = loose({ b5: 27, c200: 15, c100: 16, c25: 20, c10: 3, c5: 1 });
  assert.equal(tillCents(counts, sealed()), 18635);
  const plan = planCashout({ counts });
  assert.equal(plan.ok, true);
  assert.deepEqual(plan.lowIds, ["c5", "c10"]);
  assert.equal(plan.dropCents, 335);
  assert.deepEqual(looseMap(plan.drop), { c200: 1, c100: 1, c25: 1, c10: 1 });
  assert.equal(plan.drop.some((it) => it.id === "c5"), false);
  assert.deepEqual(loanMap(plan), { c5: 1, c10: 1 });
  assert.equal(plan.loanBills.qty, 2);
  assert.equal(plan.loanCents, 1700);
  assertInvariant(plan);
  assertWithinTill(plan);
  assert.equal(equationText(plan), "Till $186.35 − Drop $3.35 + Loan $17.00 = $200.00 ✓");
});

test("a $12 shortfall does not auto-add a $50 or $25 roll", () => {
  const toonies = loose({ b5: 31, c200: 4, c100: 19, c25: 15, c10: 15, c5: 15 });
  assert.equal(tillCents(toonies, sealed()), 18800);
  const skipped = planCashout({ counts: toonies });
  assert.deepEqual(skipped.lowIds, ["c200"]);
  assert.deepEqual(loanMap(skipped), {});
  assert.equal(skipped.dropCents, 300);
  assert.deepEqual(looseMap(skipped.drop), { c100: 3 });
  assert.equal(skipped.loanBills.qty, 3);
  assertInvariant(skipped);

  const both = loose({ b5: 31, c200: 4, c100: 15, c25: 32, c10: 20, c5: 0 });
  assert.equal(tillCents(both, sealed()), 18800);
  const nickelOnly = planCashout({ counts: both });
  assert.deepEqual(nickelOnly.lowIds, ["c5", "c200"]);
  assert.deepEqual(loanMap(nickelOnly), { c5: 1 });
  assert.equal(nickelOnly.dropCents, 0);
  assert.equal(nickelOnly.loanBills.qty, 2);
  assert.equal(nickelOnly.loanCents, 1200);
  assertInvariant(nickelOnly);

  const loonies = loose({ b5: 30, c200: 16, c100: 0, c25: 15, c10: 15, c5: 15 });
  assert.equal(tillCents(loonies, sealed()), 18800);
  const noLoonie = planCashout({ counts: loonies });
  assert.deepEqual(noLoonie.lowIds, ["c100"]);
  assert.deepEqual(loanMap(noLoonie), {});
  assert.equal(noLoonie.dropCents, 300);
  assert.equal(noLoonie.loanBills.qty, 3);
  assertInvariant(noLoonie);
});

test("a large roll auto-selects when the shortfall absorbs it within $10", () => {
  const counts = loose({ b5: 27, c200: 0, c100: 15, c25: 31, c10: 15, c5: 15 });
  assert.equal(tillCents(counts, sealed()), 16000);
  const plan = planCashout({ counts });
  assert.deepEqual(plan.lowIds, ["c200"]);
  assert.deepEqual(loanMap(plan), { c200: 1 });
  assert.equal(plan.dropCents, 1000);
  assert.deepEqual(looseMap(plan.drop), { c100: 10 });
  assert.equal(plan.loanBills.qty, 0);
  assert.equal(plan.loanCents, 5000);
  assertInvariant(plan);
  assertWithinTill(plan);

  const justOver = loose({ b5: 27, c200: 0, c100: 16, c25: 31, c10: 15, c5: 15 });
  assert.equal(tillCents(justOver, sealed()), 16100);
  const held = planCashout({ counts: justOver });
  assert.deepEqual(held.lowIds, ["c200"]);
  assert.deepEqual(loanMap(held), {});
  assert.equal(held.dropCents, 100);
  assert.deepEqual(looseMap(held.drop), { c100: 1 });
  assert.equal(held.loanBills.qty, 8);
  assertInvariant(held);
});

test("several low small rolls are capped at one each and ordered by need", () => {
  const counts = loose({ b5: 27, c200: 15, c100: 15, c25: 0, c10: 4, c5: 0 });
  assert.equal(tillCents(counts, sealed()), 18040);
  const plan = planCashout({ counts });
  assert.deepEqual(plan.lowIds, ["c5", "c25", "c10"]);
  assert.deepEqual(loanMap(plan), { c5: 1, c10: 1, c25: 1 });
  for (const row of plan.loanRolls) assert.ok(row.qty <= 1);
  assert.equal(plan.dropCents, 240);
  assert.deepEqual(looseMap(plan.drop), { c200: 1, c10: 4 });
  assert.equal(plan.loanBills.qty, 1);
  assert.equal(plan.loanCents, 2200);
  assertInvariant(plan);
  assertWithinTill(plan);
});

test("a sealed roll suppresses the low flag and still counts in the float", () => {
  const counts = loose({ b5: 26, c200: 15, c100: 15, c25: 32, c10: 20, c5: 0 });
  const unopened = sealed({ c5: 1 });
  assert.equal(tillCents(counts, unopened), 18700);
  const plan = planCashout({ counts, unopened });
  assert.equal(plan.sealedCents, 200);
  assert.deepEqual(plan.lowIds, []);
  assert.deepEqual(loanMap(plan), {});
  assert.equal(plan.drop.some((it) => it.kind === "roll"), false);
  assertInvariant(plan);
});

test("manual roll locks turn one roll on or off, never a second roll", () => {
  const counts = loose({ b5: 26, c200: 15, c100: 15, c25: 32, c10: 20, c5: 0 });
  const off = planCashout({ counts, loanRolls: { c5: 0 } });
  assert.deepEqual(loanMap(off), {});
  assert.equal(off.loanRolls.find((r) => r.id === "c5").locked, true);
  assert.equal(off.dropCents, 0);
  assert.equal(off.loanBills.qty, 3);
  assert.equal(off.loanCents, 1500);
  assertInvariant(off);

  const capped = planCashout({ counts, loanRolls: { c5: 2 } });
  assert.deepEqual(loanMap(capped), { c5: 1 });
  assert.equal(capped.loanRolls.find((r) => r.id === "c5").locked, true);
  assert.equal(capped.loanRolls.find((r) => r.id === "c5").qty, 1);
  assert.equal(capped.dropCents, 200);
  assert.equal(capped.loanBills.qty, 3);
  assert.equal(capped.loanCents, 1700);
  assertInvariant(capped);
  assertWithinTill(capped);

  const piled = planCashout({ counts, loanRolls: { c5: 9, c10: 4 } });
  for (const row of piled.loanRolls) assert.ok(row.qty <= 1);
  assert.equal(piled.loanRolls.find((r) => r.id === "c5").qty, 1);
  assert.equal(piled.loanRolls.find((r) => r.id === "c10").qty, 1);
  assertInvariant(piled);

  const forced = planCashout({ counts: loose({ b5: 31, c200: 4, c100: 19, c25: 15, c10: 15, c5: 15 }), loanRolls: { c200: 1 } });
  assert.equal(forced.ok, true);
  assert.deepEqual(loanMap(forced), { c200: 1 });
  assert.equal(forced.dropCents, 3800);
  assert.equal(forced.loanCents, 5000);
  assert.equal(forced.loanBills.qty, 0);
  assert.equal(forced.drop.some((it) => it.id === "c200"), false);
  assertInvariant(forced);
  assertWithinTill(forced);
});

test("sealed rolls are dropped only when loose cash cannot make the amount", () => {
  const counts = loose({ b5: 20 });
  const unopened = sealed({ c200: 1, c100: 1, c25: 1, c10: 1, c5: 1 });
  assert.equal(tillCents(counts, unopened), 19200);
  const plan = planCashout({ counts, unopened });
  assert.equal(plan.ok, true);
  assert.deepEqual(plan.lowIds, []);
  assert.deepEqual(loanMap(plan), {});
  assert.deepEqual(rollMap(plan.drop), { c5: 1 });
  assert.deepEqual(looseMap(plan.drop), {});
  assert.equal(plan.dropCents, 200);
  assert.equal(plan.loanBills.qty, 2);
  assert.equal(plan.loanCents, 1000);
  assertInvariant(plan);

  const over = planCashout({
    counts: loose(),
    unopened: sealed({ c200: 5 }),
  });
  assert.equal(over.tillCents, 25000);
  assert.equal(over.status, "over");
  assert.equal(over.loanCents, 0);
  assert.deepEqual(rollMap(over.drop), { c200: 1 });
  assertInvariant(over);
});

test("a locked roll the till cannot balance is refused", () => {
  const counts = loose({ b5: 39 });
  assert.equal(tillCents(counts, sealed()), 19500);
  const plan = planCashout({ counts, loanRolls: { c5: 1, c10: 0, c25: 0, c100: 0, c200: 0 } });
  assert.equal(plan.ok, false);
  assert.equal(plan.reason, "impossible");
  assert.equal(plan.loanRolls.find((r) => r.id === "c5").qty, 1);

  const auto = planCashout({ counts });
  assert.equal(auto.ok, true);
  assert.equal(auto.loanRolls.find((r) => r.id === "c5").qty, 0);
  assert.equal(auto.loanRolls.find((r) => r.id === "c10").qty, 1);
  assert.equal(auto.loanRolls.find((r) => r.id === "c25").qty, 1);
  assert.equal(auto.loanRolls.find((r) => r.id === "c100").qty, 0);
  assert.equal(auto.loanRolls.find((r) => r.id === "c200").qty, 0);
  assertInvariant(auto);
});

test("loan lines never include $10, $20, $50, or $100", () => {
  const plan = planCashout({
    counts: loose({ b5: 10, c5: 0, c10: 0, c25: 0, c100: 0, c200: 0 }),
    unopened: sealed(),
  });
  assert.equal(plan.ok, true);
  const ids = new Set([
    ...plan.drop.map((it) => it.id),
    ...plan.loanRolls.filter((it) => it.qty > 0).map((it) => it.id),
    "b5",
  ]);
  for (const bill of BIG_BILLS) assert.equal(ids.has(bill.id), false);
  assert.deepEqual(Object.keys(plan.loanBills).sort(), ["cents", "qty"]);
});

function canMake(amount, pieces) {
  let dp = new Uint8Array(amount + 1);
  dp[0] = 1;
  for (const p of pieces) {
    if (p.max <= 0 || p.unit <= 0) continue;
    const next = new Uint8Array(amount + 1);
    const n = dp.length;
    const value = p.unit;
    const count = p.max;
    for (let r = 0; r < value && r < n; r++) {
      const q = [];
      let head = 0;
      for (let a = r; a < n; a += value) {
        if (dp[a]) q.push(a);
        const minA = a - count * value;
        while (head < q.length && q[head] < minA) head++;
        if (head < q.length) next[a] = 1;
      }
    }
    dp = next;
  }
  return dp;
}

function minDrop(shortfall, rollCents) {
  if (rollCents >= shortfall) return rollCents - shortfall;
  const rem = (shortfall - rollCents) % 500;
  return rem === 0 ? 0 : 500 - rem;
}

function piecesOf(counts, unopened, pred, kind) {
  const out = [];
  const ids = kind === "roll" ? COIN_IDS : ["c200", "c100", "c25", "c10", "c5", "b5"];
  for (const id of ids) {
    if (pred && !pred(id)) continue;
    const max = kind === "roll" ? unopened[id] || 0 : counts[id] || 0;
    const unit = kind === "roll" ? ROLL[id] : CENT[id];
    if (max > 0) out.push({ unit, max });
  }
  return out;
}

function assertOptimalDrop(plan) {
  const rollCents = plan.loanRolls.reduce((s, it) => s + it.cents, 0);
  const base = minDrop(plan.shortfallCents, rollCents);
  const loosePieces = piecesOf(plan.counts, plan.unopened, null, "loose");
  const looseMax = loosePieces.reduce((s, p) => s + p.unit * p.max, 0);
  const looseCan = canMake(Math.max(looseMax, 0), loosePieces);
  let expected = null;
  for (let d = base; d <= looseMax; d += 500) {
    if (looseCan[d]) {
      expected = d;
      break;
    }
  }
  if (expected == null) {
    const all = loosePieces.concat(piecesOf(plan.counts, plan.unopened, null, "roll"));
    const allMax = all.reduce((s, p) => s + p.unit * p.max, 0);
    const allCan = canMake(allMax, all);
    for (let d = base; d <= allMax; d += 500) {
      if (allCan[d]) {
        expected = d;
        break;
      }
    }
    assert.equal(plan.drop.some((it) => it.kind === "roll"), true);
  } else {
    assert.equal(plan.drop.some((it) => it.kind === "roll"), false);
  }
  assert.equal(plan.dropCents, expected);

  const loanQty = Object.fromEntries(plan.loanRolls.map((r) => [r.id, r.qty]));
  const plenty = piecesOf(plan.counts, null, (id) => id !== "b5" && plan.counts[id] >= 15 && !(loanQty[id] > 0), "loose");
  const scarce = piecesOf(plan.counts, null, (id) => id !== "b5" && plan.counts[id] > 0 && (plan.counts[id] < 15 || loanQty[id] > 0), "loose");
  const bills = piecesOf(plan.counts, null, (id) => id === "b5", "loose");
  const amount = plan.dropCents;
  if (amount === 0) return;
  const usedBill = plan.drop.some((it) => it.id === "b5");
  const usedScarce = plan.drop.some((it) => it.kind === "loose" && (plan.counts[it.id] < 15 || loanQty[it.id] > 0));
  if (canMake(amount, plenty)[amount]) {
    assert.equal(usedBill, false);
    assert.equal(usedScarce, false);
  } else if (canMake(amount, plenty.concat(bills))[amount]) {
    assert.equal(usedScarce, false);
  } else {
    const looseCan = canMake(amount, plenty.concat(bills, scarce))[amount] === 1;
    assert.equal(looseCan || plan.drop.some((it) => it.kind === "roll"), true);
  }
}

test("randomized tills keep till − drop + loan on $200.00", () => {
  const rng = mulberry32(0x5a17);
  let exact = 0;
  let over = 0;
  let short = 0;
  let impossible = 0;
  let low = 0;
  let multi = 0;
  const N = 2000;
  for (let i = 0; i < N; i++) {
    const counts = loose({
      b5: Math.floor(rng() * 36),
      c200: Math.floor(rng() * 24),
      c100: Math.floor(rng() * 24),
      c25: Math.floor(rng() * 36),
      c10: Math.floor(rng() * 40),
      c5: Math.floor(rng() * 36),
    });
    const unopened = sealed({
      c200: rng() < 0.2 ? 1 : 0,
      c100: rng() < 0.2 ? 1 : 0,
      c25: rng() < 0.2 ? 1 : 0,
      c10: rng() < 0.2 ? 1 : 0,
      c5: rng() < 0.2 ? 1 : 0,
    });
    const loanRolls = {};
    if (rng() < 0.25) {
      const id = COIN_IDS[Math.floor(rng() * COIN_IDS.length)];
      loanRolls[id] = Math.floor(rng() * 3);
    }
    const plan = planCashout({ counts, unopened, loanRolls });
    assert.deepEqual(plan.lowIds, lowCoinIds(counts, unopened));
    if (plan.lowIds.length) low++;
    if (plan.lowIds.length > 1) multi++;
    for (const row of plan.loanRolls) {
      assert.ok(row.qty === 0 || row.qty === 1, `${row.id} qty ${row.qty}`);
    }
    if (!plan.ok) {
      impossible++;
      assert.equal(plan.reason, "impossible");
      continue;
    }
    if (plan.status === "exact") exact++;
    else if (plan.status === "over") over++;
    else short++;
    assertInvariant(plan);
    assertWithinTill(plan);
    assert.equal(plan.tillCents, tillCents(counts, unopened));
    if (plan.status !== "short") {
      assert.equal(plan.loanCents, 0);
      assert.deepEqual(loanMap(plan), {});
    } else {
      for (const row of plan.loanRolls) {
        assert.ok(row.qty === 0 || row.qty === 1);
        if (row.auto) assert.equal(row.low, true);
        if (row.locked) assert.equal(row.qty, loanRolls[row.id] > 0 ? 1 : 0);
      }
    }
    assert.equal(equationText(plan).endsWith("$200.00 ✓"), true);
  }
  assert.ok(short > 200, `short ${short}`);
  assert.ok(over > 50, `over ${over}`);
  assert.ok(low > 200, `low ${low}`);
  assert.ok(multi > 50, `multi ${multi}`);
  console.log(`random ${N} exact=${exact} over=${over} short=${short} impossible=${impossible} low=${low} multi=${multi}`);
});

test("randomized drops are the smallest loose-first amount that balances", () => {
  const rng = mulberry32(99);
  let checked = 0;
  for (let i = 0; i < 800 && checked < 250; i++) {
    const counts = loose({
      b5: Math.floor(rng() * 20),
      c200: Math.floor(rng() * 16),
      c100: Math.floor(rng() * 16),
      c25: Math.floor(rng() * 20),
      c10: Math.floor(rng() * 20),
      c5: Math.floor(rng() * 20),
    });
    const unopened = sealed({
      c200: rng() < 0.15 ? 1 : 0,
      c100: rng() < 0.15 ? 1 : 0,
      c25: rng() < 0.15 ? 1 : 0,
      c10: rng() < 0.15 ? 1 : 0,
      c5: rng() < 0.15 ? 1 : 0,
    });
    const plan = planCashout({ counts, unopened });
    if (!plan.ok || plan.status === "exact") continue;
    assertOptimalDrop(plan);
    assertInvariant(plan);
    checked++;
  }
  assert.ok(checked >= 200, `checked ${checked}`);
});

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
