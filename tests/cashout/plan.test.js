import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_ROLLS,
  DENOMS,
  TARGET_CENTS,
  formatMoney,
  orBounded,
  parseMoneyToCents,
  planCashout,
} from "../../cashout/plan.js";

const CENT = Object.fromEntries(DENOMS.map((d) => [d.id, d.cents]));

function counts(partial) {
  return { b5: 0, c200: 0, c100: 0, c25: 0, c10: 0, c5: 0, ...partial };
}

function qtyMap(items) {
  const m = {};
  for (const it of items) m[it.id] = it.qty;
  return m;
}

function sumCounts(c) {
  return DENOMS.reduce((s, d) => s + c[d.id] * d.cents, 0);
}

test("money helpers", () => {
  assert.equal(formatMoney(0), "$0.00");
  assert.equal(formatMoney(5), "$0.05");
  assert.equal(formatMoney(15085), "$150.85");
  assert.equal(formatMoney(20000), "$200.00");
  assert.equal(formatMoney(199950), "$1,999.50");
  assert.equal(parseMoneyToCents("50"), 5000);
  assert.equal(parseMoneyToCents("$2"), 200);
  assert.equal(parseMoneyToCents("0.05"), 5);
  assert.equal(parseMoneyToCents(".5"), 50);
  assert.equal(parseMoneyToCents("1.03"), 103);
  assert.equal(parseMoneyToCents("1.005"), null);
  assert.equal(parseMoneyToCents(""), null);
  assert.equal(parseMoneyToCents("0"), null);
  assert.equal(parseMoneyToCents("-5"), null);
});

test("orBounded matches brute force", () => {
  const base = new Uint8Array(80);
  base[0] = 1;
  base[3] = 1;
  base[15] = 1;
  const out = new Uint8Array(80);
  orBounded(base, 5, 2, out);
  const brute = new Uint8Array(80);
  for (let a = 0; a < 80; a++) {
    for (let k = 0; k <= 2; k++) {
      const prev = a - k * 5;
      if (prev >= 0 && base[prev]) brute[a] = 1;
    }
  }
  assert.deepEqual(Array.from(out), Array.from(brute));
});

function loanValues(rolls) {
  return [rolls.c200, rolls.c100, rolls.c25, rolls.c10, rolls.c5, 500].filter((v) => v > 0);
}

function cacheLoanable(rolls, store) {
  const key = JSON.stringify(rolls);
  if (store.has(key)) return store.get(key);
  const dp = new Uint8Array(TARGET_CENTS + 1);
  dp[0] = 1;
  for (const v of loanValues(rolls)) {
    for (let a = v; a <= TARGET_CENTS; a++) if (dp[a - v]) dp[a] = 1;
  }
  store.set(key, dp);
  return dp;
}

function canRemoveUpTo(max, c) {
  let cur = new Set([0]);
  for (const d of DENOMS) {
    const next = new Set(cur);
    const v = d.cents;
    const n = c[d.id];
    for (const base of cur) {
      for (let k = 1; k <= n; k++) {
        const a = base + k * v;
        if (a > max) break;
        next.add(a);
      }
    }
    cur = next;
  }
  return cur;
}

function removalPieces(amount, c) {
  const denoms = DENOMS.slice().sort((a, b) => b.cents - a.cents);
  const memo = new Map();
  function solve(i, rem) {
    const key = i + ":" + rem;
    if (memo.has(key)) return memo.get(key);
    if (rem === 0) return { pieces: 0, qty: {} };
    if (i >= denoms.length) return null;
    const d = denoms[i];
    const maxK = Math.min(c[d.id], Math.floor(rem / d.cents));
    let best = null;
    for (let k = 0; k <= maxK; k++) {
      const sub = solve(i + 1, rem - k * d.cents);
      if (!sub) continue;
      const pieces = sub.pieces + k;
      if (!best || pieces < best.pieces || (pieces === best.pieces && k > (best.qty[d.id] || 0))) {
        best = { pieces, qty: { ...sub.qty, [d.id]: k } };
      }
    }
    if (best) {
      const qty = {};
      for (const [id, q] of Object.entries(best.qty)) if (q > 0) qty[id] = q;
      best = { pieces: best.pieces, qty };
    }
    memo.set(key, best);
    return best;
  }
  return solve(0, amount);
}

function bruteBestLoan(amount, rolls, weights) {
  const U = [
    ["c200", rolls.c200],
    ["c100", rolls.c100],
    ["c25", rolls.c25],
    ["c10", rolls.c10],
    ["c5", rolls.c5],
    ["b5", 500],
  ].filter(([, v]) => v > 0);
  let best = null;
  function consider(qty) {
    let cents = 0;
    let pieces = 0;
    let cost = 0;
    let rollsN = 0;
    let bills = 0;
    for (let i = 0; i < U.length; i++) {
      cents += qty[i] * U[i][1];
      pieces += qty[i];
      cost += qty[i] * (weights[U[i][0]] || 0);
      if (U[i][0] === "b5") bills += qty[i];
      else rollsN += qty[i];
    }
    if (cents !== amount) return;
    const mix = rollsN > 0 && bills > 0 ? 0 : 1;
    const cand = { cost, pieces, mix, qty: qty.slice() };
    if (!best || better(cand, best)) best = cand;
  }
  function better(a, b) {
    if (a.cost !== b.cost) return a.cost < b.cost;
    if (a.pieces !== b.pieces) return a.pieces < b.pieces;
    if (a.mix !== b.mix) return a.mix < b.mix;
    for (let i = 0; i < a.qty.length; i++) if (a.qty[i] !== b.qty[i]) return a.qty[i] > b.qty[i];
    return false;
  }
  const maxes = U.map(([, v]) => Math.floor(amount / v));
  function rec(i, rem, qty) {
    if (i === U.length - 1) {
      const v = U[i][1];
      if (rem % v === 0) {
        qty[i] = rem / v;
        consider(qty);
      }
      qty[i] = 0;
      return;
    }
    // Bound the first three loops; the $5-sized and $2 units finish the remainder.
    const v = U[i][1];
    const cap = Math.min(maxes[i], Math.floor(rem / v));
    for (let k = cap; k >= 0; k--) {
      qty[i] = k;
      rec(i + 1, rem - k * v, qty);
    }
    qty[i] = 0;
  }
  // Only brute when the search is small enough: nickel roll >= 200.
  if (U.some(([, v]) => v > 0 && v < 200)) return null;
  rec(0, amount, new Array(U.length).fill(0));
  if (!best) return null;
  const items = [];
  for (let i = 0; i < U.length; i++) {
    if (best.qty[i] > 0) items.push({ id: U[i][0], qty: best.qty[i], cents: best.qty[i] * U[i][1] });
  }
  return items;
}

function assertEquation(plan) {
  assert.equal(
    plan.countedCents + plan.extrasCents - plan.removalCents + plan.loanCents,
    TARGET_CENTS
  );
}

function assertWithinCounts(plan, c) {
  for (const it of plan.removal) {
    assert.ok(it.qty > 0 && it.qty <= c[it.id], it.id);
    assert.equal(it.cents, it.qty * CENT[it.id]);
  }
}

function keptWeights(c, removal) {
  const w = { ...c };
  for (const it of removal) w[it.id] -= it.qty;
  return w;
}

const CASES = [
  {
    name: "0",
    counts: counts({}),
    extras: [],
    expect: {
      status: "short",
      removal: {},
      loan: { c200: 4 },
      removalCents: 0,
      loanCents: 20000,
    },
  },
  {
    name: "37.10",
    counts: counts({ b5: 5, c200: 4, c100: 3, c25: 2, c10: 4, c5: 4 }),
    extras: [],
    expect: {
      status: "short",
      removal: { c10: 1 },
      removalCents: 10,
      loanCents: 16300,
    },
  },
  {
    name: "150.85",
    counts: counts({ b5: 30, c25: 3, c10: 1 }),
    extras: [],
    expect: {
      status: "short",
      removal: { c25: 3, c10: 1 },
      loan: { c200: 1 },
      removalCents: 85,
      loanCents: 5000,
    },
  },
  {
    name: "199.95",
    counts: counts({ b5: 30, c200: 20, c100: 5, c25: 10, c10: 20, c5: 9 }),
    extras: [],
    expect: {
      status: "short",
      removal: { c100: 1, c25: 3, c10: 2 },
      loan: { c5: 1 },
      removalCents: 195,
      loanCents: 200,
    },
  },
  {
    name: "199.90",
    counts: counts({ b5: 30, c200: 20, c100: 5, c25: 12, c10: 14, c5: 10 }),
    extras: [],
    expect: {
      status: "short",
      removal: { c100: 1, c25: 3, c10: 1, c5: 1 },
      loan: { c5: 1 },
      removalCents: 190,
      loanCents: 200,
    },
  },
  {
    name: "200",
    counts: counts({ b5: 32, c200: 10, c100: 10, c25: 8 }),
    extras: [],
    // 32*500=16000, 10*200=2000, 10*100=1000, 8*25=200 → 19200. Fix below.
  },
  {
    name: "200.05",
    counts: counts({ b5: 40, c5: 1 }),
    extras: [],
    expect: {
      status: "over",
      removal: { c5: 1 },
      loan: {},
      removalCents: 5,
      loanCents: 0,
    },
  },
  {
    name: "213.40",
    counts: counts({ b5: 40, c200: 4, c100: 4, c25: 4, c10: 3, c5: 2 }),
    extras: [],
    expect: {
      status: "over",
      removal: { b5: 2, c200: 1, c100: 1, c25: 1, c10: 1, c5: 1 },
      loan: {},
      removalCents: 1340,
      loanCents: 0,
    },
  },
  {
    name: "253.10",
    counts: counts({ b5: 50, c200: 1, c25: 2, c10: 4, c5: 4 }),
    extras: [],
    expect: {
      status: "over",
      removal: { b5: 10, c200: 1, c25: 2, c10: 4, c5: 4 },
      loan: {},
      removalCents: 5310,
      loanCents: 0,
    },
  },
  {
    name: "extras-only $60",
    counts: counts({}),
    extras: [5000, 1000],
    expect: {
      status: "short",
      removal: {},
      loan: { c200: 2, c100: 1, c25: 1, b5: 1 },
      removalCents: 0,
      loanCents: 14000,
    },
  },
  {
    name: "scarce small coins",
    counts: counts({ b5: 24, c200: 20, c100: 20, c25: 40, c10: 0, c5: 0 }),
    extras: [],
    expect: {
      status: "short",
      removal: {},
      loan: { c10: 2 },
      removalCents: 0,
      loanCents: 1000,
    },
  },
];

// $200 even: 30×$5 + 10×$2 + 10×$1 + 20×25¢ = 15000+2000+1000+500.
CASES.find((c) => c.name === "200").counts = counts({ b5: 33, c200: 10, c100: 10, c25: 20 });
CASES.find((c) => c.name === "200").expect = {
  status: "exact",
  removal: {},
  loan: {},
  removalCents: 0,
  loanCents: 0,
};

test("named cases hit the hand-checked plans", () => {
  const lines = [];
  for (const cs of CASES) {
    const total = sumCounts(cs.counts) + cs.extras.reduce((s, n) => s + n, 0);
    const plan = planCashout({ counts: cs.counts, extras: cs.extras });
    assert.equal(plan.ok, true, cs.name);
    assert.equal(plan.status, cs.expect.status, cs.name);
    assert.equal(plan.removalCents, cs.expect.removalCents, cs.name + " removal cents");
    assert.equal(plan.loanCents, cs.expect.loanCents, cs.name + " loan cents");
    assert.deepEqual(qtyMap(plan.removal), cs.expect.removal, cs.name + " removal");
    if (cs.expect.loan) assert.deepEqual(qtyMap(plan.loan), cs.expect.loan, cs.name + " loan");
    assertEquation(plan);
    assertWithinCounts(plan, cs.counts);
    if (plan.status === "short" && plan.removalCents > 0) {
      const few = removalPieces(plan.removalCents, cs.counts);
      assert.deepEqual(qtyMap(plan.removal), few.qty, cs.name + " fewest pieces");
    }
    if (plan.status === "short") {
      const w = keptWeights(cs.counts, plan.removal);
      const brute = bruteBestLoan(plan.loanCents, DEFAULT_ROLLS, w);
      if (brute) assert.deepEqual(qtyMap(plan.loan), qtyMap(brute), cs.name + " loan vs brute");
    }
    for (const alt of plan.alternatives) {
      assert.equal(cs.counts && true, true);
      const check = plan.countedCents + plan.extrasCents - alt.removalCents + alt.loanCents;
      assert.equal(check, TARGET_CENTS, cs.name + " alt");
      for (const it of alt.removal) assert.ok(it.qty <= cs.counts[it.id]);
    }
    lines.push(
      `${cs.name}\tcounted ${formatMoney(plan.countedCents)}\textras ${formatMoney(plan.extrasCents)}\t` +
        `${plan.status}\tremove ${formatMoney(plan.removalCents)} ${JSON.stringify(qtyMap(plan.removal))}\t` +
        `loan ${formatMoney(plan.loanCents)} ${JSON.stringify(qtyMap(plan.loan))}\talts ${plan.alternatives.length}`
    );
    assert.equal(plan.countedCents + plan.extrasCents, total);
  }
  console.log("\nNAMED PLANS\n" + lines.join("\n"));
});

test("custom roll sizes", () => {
  const rolls = { ...DEFAULT_ROLLS, c5: 1000 };
  const c = counts({ b5: 30, c200: 21, c100: 4, c25: 10, c10: 10, c5: 9 });
  assert.equal(sumCounts(c), 19995);
  const plan = planCashout({ counts: c, extras: [], rolls });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, "short");
  assert.equal(plan.removalCents, 495);
  assert.deepEqual(qtyMap(plan.removal), { c200: 2, c25: 3, c10: 2 });
  assert.equal(plan.loanCents, 500);
  assert.deepEqual(qtyMap(plan.loan), { c10: 1 });
  assertEquation(plan);

  const rolls2 = { c200: 10000, c100: 5000, c25: 2000, c10: 1000, c5: 400 };
  const c2 = counts({ b5: 36, c25: 0 });
  assert.equal(sumCounts(c2), 18000);
  const plan2 = planCashout({ counts: c2, extras: [], rolls: rolls2 });
  assert.equal(plan2.ok, true);
  assert.equal(plan2.loanCents, 2000);
  assert.deepEqual(qtyMap(plan2.loan), { c25: 1 });
  assert.equal(plan2.removalCents, 0);
  assertEquation(plan2);
});

test("extras not in 5¢ steps are refused", () => {
  const plan = planCashout({
    counts: counts({ b5: 40 }),
    extras: [103],
  });
  assert.equal(plan.ok, false);
  assert.equal(plan.reason, "extras-step");
  assert.deepEqual(plan.badExtras, [103]);
  assert.equal(plan.loan, undefined);
});

test("impossible when nothing on hand makes the gap", () => {
  const plan = planCashout({
    counts: counts({ b5: 3 }),
    extras: [19900],
  });
  assert.equal(plan.ok, false);
  assert.equal(plan.reason, "impossible");
});

test("alternatives are distinct exact plans", () => {
  const c = counts({ b5: 30, c25: 3, c10: 1 });
  const plan = planCashout({ counts: c, extras: [] });
  assert.ok(plan.alternatives.length >= 1 && plan.alternatives.length <= 2);
  const primary = JSON.stringify(qtyMap(plan.loan)) + JSON.stringify(qtyMap(plan.removal));
  for (const alt of plan.alternatives) {
    const check = plan.countedCents + plan.extrasCents - alt.removalCents + alt.loanCents;
    assert.equal(check, TARGET_CENTS);
    const key = JSON.stringify(qtyMap(alt.loan)) + JSON.stringify(qtyMap(alt.removal));
    assert.notEqual(key, primary);
    for (const it of alt.loan) {
      const value = it.id === "b5" ? 500 : DEFAULT_ROLLS[it.id];
      assert.equal(it.cents, it.qty * value);
      assert.equal(it.cents % value, 0);
    }
  }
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

function randomCase(rng, rolls) {
  const c = counts({
    b5: Math.floor(rng() * 31),
    c200: Math.floor(rng() * 26),
    c100: Math.floor(rng() * 26),
    c25: Math.floor(rng() * 41),
    c10: Math.floor(rng() * 51),
    c5: Math.floor(rng() * 41),
  });
  const chips = [5000, 2500, 1000, 500, 200];
  const extras = [];
  const n = Math.floor(rng() * 4);
  for (let i = 0; i < n; i++) {
    if (rng() < 0.15) extras.push(5 * (1 + Math.floor(rng() * 400)));
    else extras.push(chips[Math.floor(rng() * chips.length)]);
  }
  if (rng() < 0.02) extras.push(1 + Math.floor(rng() * 4));
  return { counts: c, extras, rolls };
}

function verifyProperties(plan, input, loanable) {
  const C = sumCounts(input.counts);
  const E = input.extras.reduce((s, n) => s + n, 0);
  if (input.extras.some((n) => n % 5 !== 0)) {
    assert.equal(plan.ok, false);
    assert.equal(plan.reason, "extras-step");
    return;
  }
  const S = TARGET_CENTS - C - E;
  if (!plan.ok) {
    if (S > 0) {
      const can = canRemoveUpTo(C, input.counts);
      for (const r of can) {
        const loan = S + r;
        assert.ok(loan > TARGET_CENTS || !loanable[loan], "claimed impossible but a removal exists");
      }
    } else if (S < 0) {
      const need = -S;
      if (need <= C) {
        const can = canRemoveUpTo(need, input.counts);
        assert.equal(can.has(need), false);
      }
    } else {
      assert.fail("exact total should be ok");
    }
    return;
  }
  assert.equal(plan.countedCents, C);
  assert.equal(plan.extrasCents, E);
  assertEquation(plan);
  assertWithinCounts(plan, input.counts);
  for (const it of plan.loan) {
    assert.ok(["b5", "c200", "c100", "c25", "c10", "c5"].includes(it.id));
    assert.equal(Number.isInteger(it.qty) && it.qty > 0, true);
    const unit = it.id === "b5" ? 500 : input.rolls[it.id];
    assert.ok(unit > 0);
    assert.equal(it.cents, it.qty * unit);
  }
  const lowOn = input.low && DENOMS.some((d) => input.low[d.id]);
  if (S === 0) {
    assert.equal(plan.removalCents, 0);
    assert.equal(plan.loanCents, 0);
  } else if (S < 0) {
    assert.equal(plan.removalCents, -S);
    assert.equal(plan.loanCents, 0);
    assert.equal(plan.status, "over");
  } else {
    assert.equal(plan.status, "short");
    assert.equal(plan.loanCents, S + plan.removalCents);
    if (!lowOn) {
      const can = canRemoveUpTo(plan.removalCents, input.counts);
      for (const r of can) {
        if (r >= plan.removalCents) continue;
        const loan = S + r;
        assert.ok(loan > TARGET_CENTS || !loanable[loan], "removal is not minimal, smaller " + r);
      }
    } else {
      assert.equal(plan.lowPriority, true);
      const greedy = greedyOffice(S, input.low, input.rolls);
      let lowCents = 0;
      let fiveCents = 0;
      for (const it of plan.loan) {
        if (it.id === "b5") fiveCents += it.cents;
        else if (input.low[it.id]) lowCents += it.cents;
      }
      assert.ok(lowCents >= greedy.lowCents, `low rolls ${lowCents} < ${greedy.lowCents}`);
      assert.ok(fiveCents >= greedy.fiveCents, `fives ${fiveCents} < ${greedy.fiveCents}`);
    }
  }
  if (plan.ok && lowOn && plan.removalCents > 0 && plan.removal.some((it) => input.low[it.id])) {
    const blocked = { ...input.counts };
    for (const d of DENOMS) if (input.low[d.id]) blocked[d.id] = 0;
    const can = canRemoveUpTo(plan.removalCents, blocked);
    assert.equal(can.has(plan.removalCents), false, "took out a low denomination when another way exists");
  }
}

function greedyOffice(shortfall, low, rolls) {
  let remain = shortfall;
  let lowCents = 0;
  const ids = ["c200", "c100", "c25", "c10", "c5"]
    .filter((id) => low[id])
    .sort((a, b) => rolls[b] - rolls[a] || CENT[b] - CENT[a]);
  for (const id of ids) {
    const qty = Math.floor(remain / rolls[id]);
    lowCents += qty * rolls[id];
    remain -= qty * rolls[id];
  }
  return { lowCents, fiveCents: Math.floor(remain / 500) * 500 };
}

test("50k random tills hit $200 with a minimal removal", () => {
  const rng = mulberry32(0x5a17);
  const rolls = { ...DEFAULT_ROLLS };
  const loanable = cacheLoanable(rolls, new Map());
  const N = 50000;
  let ok = 0;
  let refused = 0;
  let badStep = 0;
  let lowCases = 0;
  let multiLow = 0;
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    const input = randomCase(rng, rolls);
    input.rolls = rolls;
    input.low = {};
    let marks = 0;
    for (const d of DENOMS) {
      input.low[d.id] = rng() < 0.4;
      if (input.low[d.id]) marks++;
    }
    if (marks > 0) lowCases++;
    if (marks > 1) multiLow++;
    const plan = planCashout(input, { alternatives: false });
    if (input.extras.some((n) => n % 5 !== 0)) badStep++;
    else if (plan.ok) ok++;
    else refused++;
    verifyProperties(plan, input, loanable);
  }
  const ms = Date.now() - t0;
  console.log(`STRESS ${N} in ${ms}ms  ok=${ok} impossible=${refused} bad-step=${badStep} low=${lowCases} multi=${multiLow}`);
  assert.ok(ok > 40000, "expected most random tills to have a plan, got " + ok);
  assert.ok(multiLow > 10000, "expected many multi-select low-on cases, got " + multiLow);
});

test("low-on marks fill those rolls first, then $5 bills", () => {
  const till = counts({ b5: 20, c200: 10, c100: 10, c25: 20, c10: 20, c5: 25 });
  assert.equal(sumCounts(till), 13825);
  const low = { b5: false, c200: false, c100: true, c25: false, c10: true, c5: false };
  const plan = planCashout({ counts: till, extras: [2500], low });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, "short");
  assert.equal(plan.countedCents + plan.extrasCents, 16325);
  assert.deepEqual(plan.prioritizing, ["$1", "10¢"]);
  assert.deepEqual(qtyMap(plan.loan), { c100: 1, c10: 2, c5: 1 });
  assert.deepEqual(qtyMap(plan.removal), { c5: 5 });
  assert.equal(plan.lowPriority, true);
  assert.ok(plan.steps.some((step) => step.id === "low"));
  assert.ok(plan.steps.some((step) => step.id === "trim"));
  assertEquation(plan);

  const multi = { b5: true, c200: false, c100: true, c25: false, c10: false, c5: true };
  const several = planCashout({ counts: till, extras: [2500], low: multi });
  assert.equal(several.ok, true);
  assert.deepEqual(several.prioritizing, ["$5", "$1", "5¢"]);
  assert.deepEqual(qtyMap(several.loan), { c100: 1, c5: 6 });
  assert.deepEqual(qtyMap(several.removal), { c25: 1 });
  assertEquation(several);

  const billsOnly = counts({ b5: 24 });
  const paired = planCashout({
    counts: billsOnly,
    low: { b5: false, c200: true, c100: true, c25: false, c10: false, c5: false },
  });
  assert.equal(paired.ok, true);
  assert.deepEqual(paired.prioritizing, ["$2", "$1"]);
  assert.deepEqual(qtyMap(paired.loan), { c200: 1, c100: 1, b5: 1 });
  assert.deepEqual(qtyMap(paired.removal), {});
  assert.ok(paired.steps.some((step) => step.id === "fives"));
  assertEquation(paired);
});

test("over plans leave low denominations in the till when they can", () => {
  const canSpareQuarters = counts({ b5: 39, c200: 2, c25: 4, c5: 20 });
  assert.equal(sumCounts(canSpareQuarters), 20100);
  const spare = planCashout({
    counts: canSpareQuarters,
    low: { b5: false, c200: false, c100: false, c25: false, c10: false, c5: true },
  });
  assert.equal(spare.ok, true);
  assert.equal(spare.status, "over");
  assert.deepEqual(qtyMap(spare.removal), { c25: 4 });
  assert.equal(spare.prioritizing.join(", "), "5¢");
  assertEquation(spare);

  const onlyNickel = counts({ b5: 40, c5: 1 });
  const forced = planCashout({
    counts: onlyNickel,
    low: { b5: false, c200: false, c100: false, c25: false, c10: false, c5: true },
  });
  assert.equal(forced.ok, true);
  assert.deepEqual(qtyMap(forced.removal), { c5: 1 });
  assertEquation(forced);
});

test("sample of plans agrees with an independent loan solver", () => {
  const rng = mulberry32(99);
  const rolls = { ...DEFAULT_ROLLS };
  for (let i = 0; i < 40; i++) {
    const input = randomCase(rng, rolls);
    input.extras = input.extras.filter((n) => n % 5 === 0);
    input.rolls = rolls;
    const plan = planCashout(input, { alternatives: false });
    if (!plan.ok || plan.status !== "short") continue;
    const w = keptWeights(input.counts, plan.removal);
    const brute = bruteBestLoan(plan.loanCents, rolls, w);
    assert.ok(brute, "brute found nothing");
    assert.deepEqual(qtyMap(plan.loan), qtyMap(brute), "loan mismatch at " + plan.loanCents);
    if (plan.removalCents > 0 && plan.removalCents <= 600) {
      const few = removalPieces(plan.removalCents, input.counts);
      assert.deepEqual(qtyMap(plan.removal), few.qty);
    }
  }
});
