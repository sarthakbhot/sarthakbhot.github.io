/**
 * Cashout planner. All money is integer cents.
 *
 * Short, nothing marked low: remove the smallest amount that lets the office
 * cover the rest with whole rolls and $5 bills, using as few pieces as
 * possible. The loan then prefers denominations that are scarcest in the till,
 * then fewer pieces, then a mix of rolls and $5 bills.
 *
 * Short, with Low-on marks: fill rolls of those denominations first, then $5
 * bills, then the same least-of heuristic for whatever is still short. If that
 * overshoots, take coins out so the till lands on exactly $200.00, and avoid
 * taking out a Low-on denomination when another take-out exists.
 *
 * Over: take out exactly the extra, preferring plentiful denominations, and
 * never a Low-on denomination when another exact take-out exists.
 * A plan is returned only when counted + extras - removed + loan = $200.00.
 */

export const TARGET_CENTS = 20000;

export const DENOMS = [
  { id: "b5", cents: 500, name: "$5", noun: "$5 bill", plural: "$5 bills" },
  { id: "c200", cents: 200, name: "$2", noun: "$2 coin", plural: "$2 coins" },
  { id: "c100", cents: 100, name: "$1", noun: "$1 coin", plural: "$1 coins" },
  { id: "c25", cents: 25, name: "25¢", noun: "25¢ coin", plural: "25¢ coins" },
  { id: "c10", cents: 10, name: "10¢", noun: "10¢ coin", plural: "10¢ coins" },
  { id: "c5", cents: 5, name: "5¢", noun: "5¢ coin", plural: "5¢ coins" },
];

export const DEFAULT_ROLLS = Object.freeze({
  c200: 5000,
  c100: 2500,
  c25: 1000,
  c10: 500,
  c5: 200,
});

const DENOM_BY_ID = Object.fromEntries(DENOMS.map((d) => [d.id, d]));
const COIN_IDS = ["c200", "c100", "c25", "c10", "c5"];

const loanableCache = new Map();

export function formatMoney(cents) {
  const neg = cents < 0;
  const n = Math.abs(Math.trunc(cents));
  const c = String(n % 100).padStart(2, "0");
  const dollars = String(Math.floor(n / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (neg ? "-$" : "$") + dollars + "." + c;
}

/** Parse a dollar string to positive integer cents, or null. */
export function parseMoneyToCents(value) {
  if (typeof value === "number") {
    if (!Number.isFinite(value) || value <= 0) return null;
    const cents = Math.round(value * 100);
    if (!Number.isSafeInteger(cents) || cents <= 0 || cents > 99999) return null;
    if (Math.abs(value * 100 - cents) > 1e-6) return null;
    return cents;
  }
  let s = String(value ?? "").trim().replace(/^\$/, "").replace(/^\+/, "");
  if (!/^\d*\.?\d*$/.test(s) || s === "" || s === ".") return null;
  const [dRaw, cRaw = ""] = s.split(".");
  if (cRaw.length > 2) return null;
  const dollars = dRaw === "" ? 0 : Number(dRaw);
  if (!Number.isSafeInteger(dollars)) return null;
  const padded = (cRaw + "00").slice(0, 2);
  const total = dollars * 100 + Number(padded);
  if (!Number.isSafeInteger(total) || total <= 0 || total > 99999) return null;
  return total;
}

export function planCashout(input = {}, options = {}) {
  const counts = normalizeCounts(input.counts);
  const extras = normalizeExtras(input.extras);
  const rolls = normalizeRolls(input.rolls);
  const low = normalizeLow(input.low);
  const wantAlts = options.alternatives !== false;
  const prioritizing = DENOMS.filter((d) => low[d.id]).map((d) => d.name);

  const countedCents = sumCounts(counts);
  const extrasCents = extras.reduce((s, n) => s + n, 0);
  const base = {
    countedCents,
    extrasCents,
    counts,
    extras,
    rolls,
    low,
    prioritizing,
  };

  const badExtras = extras.filter((n) => n % 5 !== 0);
  if (badExtras.length) {
    return { ok: false, reason: "extras-step", badExtras, ...base };
  }

  const net = countedCents + extrasCents;
  if (net === TARGET_CENTS) {
    return okPlan({
      status: "exact",
      ...base,
      removal: [],
      loan: [],
      alternatives: [],
    });
  }

  if (net > TARGET_CENTS) {
    const over = net - TARGET_CENTS;
    if (over > countedCents) {
      return { ok: false, reason: "impossible", ...base };
    }
    const removal = removalPreferMost(over, counts, low);
    if (!removal) return { ok: false, reason: "impossible", ...base };
    return okPlan({
      status: "over",
      ...base,
      removal,
      loan: [],
      steps: [],
      alternatives: [],
    });
  }

  const shortfall = TARGET_CENTS - net;
  const loanable = getLoanable(rolls);
  if (prioritizing.length) {
    const phased = planPhasedShort({ counts, shortfall, rolls, low, loanable });
    if (phased) {
      return okPlan({
        status: "short",
        ...base,
        removal: phased.removal,
        loan: phased.loan,
        steps: phased.steps,
        lowPriority: true,
        alternatives: [],
      });
    }
  }
  const removalCents = smallestRemoval(counts, shortfall, loanable, countedCents);
  if (removalCents == null) return { ok: false, reason: "impossible", ...base };

  const removal = removalFewest(removalCents, counts);
  if (!removal) return { ok: false, reason: "impossible", ...base };

  const kept = subtractCounts(counts, removal);
  const loanCents = shortfall + removalCents;
  const units = loanUnits(rolls);
  const loan = solveLoan(loanCents, units, kept, "restock");
  if (!loan) return { ok: false, reason: "impossible", ...base };

  const alternatives = wantAlts
    ? buildAlternatives({ counts, shortfall, loanable, countedCents, removal, removalCents, loan, kept, units })
    : [];

  return okPlan({
    status: "short",
    ...base,
    removal,
    loan,
    alternatives,
  });
}

function okPlan(p) {
  const removalCents = p.removal.reduce((s, it) => s + it.cents, 0);
  const loanCents = p.loan.reduce((s, it) => s + it.cents, 0);
  const check = p.countedCents + p.extrasCents - removalCents + loanCents;
  if (check !== TARGET_CENTS) {
    throw new Error("plan invariant failed: " + check);
  }
  return {
    ok: true,
    status: p.status,
    countedCents: p.countedCents,
    extrasCents: p.extrasCents,
    counts: p.counts,
    extras: p.extras,
    rolls: p.rolls,
    removal: p.removal,
    removalCents,
    loan: p.loan,
    loanCents,
    prioritizing: p.prioritizing || [],
    steps: p.steps || [],
    lowPriority: !!p.lowPriority,
    alternatives: p.alternatives,
  };
}

function normalizeLow(raw) {
  const out = {};
  for (const d of DENOMS) out[d.id] = !!(raw && raw[d.id] === true);
  return out;
}

function planPhasedShort({ counts, shortfall, rolls, low, loanable }) {
  const lowCoins = COIN_IDS.filter((id) => low[id] && rolls[id] > 0).sort((a, b) => {
    if (rolls[b] !== rolls[a]) return rolls[b] - rolls[a];
    return DENOM_BY_ID[b].cents - DENOM_BY_ID[a].cents;
  });

  const lowItems = [];
  let remain = shortfall;
  for (const id of lowCoins) {
    const value = rolls[id];
    const qty = Math.floor(remain / value);
    if (qty <= 0) continue;
    lowItems.push({ id, qty, cents: qty * value });
    remain -= qty * value;
  }

  const fiveQty = Math.floor(remain / 500);
  const fiveItems = [];
  if (fiveQty > 0) {
    fiveItems.push({ id: "b5", qty: fiveQty, cents: fiveQty * 500 });
    remain -= fiveQty * 500;
  }

  const units = loanUnits(rolls);
  const oCap = Math.min(sumCounts(counts), Math.max(0, TARGET_CENTS - remain));
  let chosen = null;
  for (let overshoot = 0; overshoot <= oCap; overshoot += 5) {
    const loanAmt = remain + overshoot;
    if (loanAmt > TARGET_CENTS || !loanable[loanAmt]) continue;
    const removal = overshoot === 0 ? [] : removalPreferMost(overshoot, counts, low);
    if (overshoot !== 0 && !removal) continue;
    const kept = overshoot === 0 ? counts : subtractCounts(counts, removal);
    const rest = loanAmt === 0 ? [] : solveLoan(loanAmt, units, kept, "restock");
    if (loanAmt !== 0 && !rest) continue;
    chosen = { removal, rest: rest || [] };
    break;
  }
  if (!chosen) return null;

  const extraLow = [];
  const extraFives = [];
  const other = [];
  for (const it of chosen.rest) {
    if (it.id === "b5") extraFives.push(it);
    else if (low[it.id]) extraLow.push(it);
    else other.push(it);
  }
  const lowAll = mergeItems(lowItems, extraLow);
  const fivesAll = mergeItems(fiveItems, extraFives);
  const loan = mergeItems(mergeItems(lowAll, fivesAll), other);
  const steps = [];
  if (lowAll.length) {
    const names = COIN_IDS.filter((id) => low[id]).map((id) => DENOM_BY_ID[id].name);
    steps.push({ id: "low", title: `Low on ${names.join(", ")}`, items: lowAll });
  }
  if (fivesAll.length) {
    steps.push({
      id: "fives",
      title: low.b5 ? "Then $5 bills, because you're low on them" : "Then $5 bills",
      items: fivesAll,
    });
  }
  if (other.length) steps.push({ id: "rest", title: "Then other rolls", items: other });
  if (chosen.removal.length) {
    steps.push({ id: "trim", title: "Take out so it lands on $200.00", items: chosen.removal });
  }
  return { loan, removal: chosen.removal, steps };
}

function mergeItems(a, b) {
  const map = new Map();
  for (const it of a.concat(b)) {
    const prev = map.get(it.id) || { id: it.id, qty: 0, cents: 0 };
    prev.qty += it.qty;
    prev.cents += it.cents;
    map.set(it.id, prev);
  }
  return DENOMS.map((d) => map.get(d.id)).filter(Boolean);
}

function normalizeCounts(raw) {
  const out = {};
  for (const d of DENOMS) {
    let n = raw && raw[d.id];
    n = Number.isFinite(n) ? Math.floor(Number(n)) : 0;
    if (n < 0) n = 0;
    if (n > 9999) n = 9999;
    out[d.id] = n;
  }
  return out;
}

function normalizeExtras(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const item of raw) {
    const n = typeof item === "number" ? item : Number(item);
    if (!Number.isFinite(n)) continue;
    const cents = Math.trunc(n);
    if (cents <= 0 || cents > 99999) continue;
    out.push(cents);
    if (out.length >= 40) break;
  }
  return out;
}

function normalizeRolls(raw) {
  const out = { ...DEFAULT_ROLLS };
  if (!raw || typeof raw !== "object") return out;
  for (const id of COIN_IDS) {
    const n = raw[id];
    if (!Number.isFinite(n)) continue;
    const cents = Math.floor(Number(n));
    if (cents > 0 && cents <= 100000) out[id] = cents;
  }
  return out;
}

function sumCounts(counts) {
  let s = 0;
  for (const d of DENOMS) s += counts[d.id] * d.cents;
  return s;
}

function subtractCounts(counts, removal) {
  const out = { ...counts };
  for (const it of removal) out[it.id] -= it.qty;
  return out;
}

function loanUnits(rolls) {
  const units = COIN_IDS.map((id) => ({
    id,
    value: rolls[id],
    kind: "roll",
  })).filter((u) => u.value > 0);
  units.push({ id: "b5", value: 500, kind: "bill" });
  return units;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
}

function getLoanable(rolls) {
  const key = COIN_IDS.map((id) => rolls[id]).join(",");
  const hit = loanableCache.get(key);
  if (hit) return hit;
  const values = loanUnits(rolls).map((u) => u.value);
  const dp = new Uint8Array(TARGET_CENTS + 1);
  dp[0] = 1;
  for (const v of values) {
    for (let a = v; a <= TARGET_CENTS; a++) {
      if (dp[a - v]) dp[a] = 1;
    }
  }
  loanableCache.set(key, dp);
  return dp;
}

function smallestRemoval(counts, shortfall, loanable, countedCents) {
  if (shortfall >= 0 && shortfall <= TARGET_CENTS && loanable[shortfall]) return 0;
  const max = countedCents;
  const tryLimit = (limit) => {
    const can = reachableCounts(counts, limit);
    for (let r = 0; r <= limit; r++) {
      const loan = shortfall + r;
      if (loan <= TARGET_CENTS && can[r] && loanable[loan]) return r;
    }
    return null;
  };
  const quick = Math.min(max, 2500);
  const found = tryLimit(quick);
  if (found != null || quick >= max) return found;
  return tryLimit(max);
}

/** Boolean amounts makeable from the counted pieces. */
function reachableCounts(counts, max) {
  let dp = new Uint8Array(max + 1);
  dp[0] = 1;
  for (const d of DENOMS) {
    const count = counts[d.id];
    if (count <= 0) continue;
    const next = new Uint8Array(max + 1);
    orBounded(dp, d.cents, count, next);
    dp = next;
  }
  return dp;
}

/**
 * out[a] = 1 when some k in 0..count has base[a - k * value] set.
 * base and out may not alias.
 */
export function orBounded(base, value, count, out) {
  const n = base.length;
  if (!(value > 0) || !(count > 0)) {
    out.set(base);
    return;
  }
  out.fill(0);
  for (let r = 0; r < value && r < n; r++) {
    const q = [];
    let head = 0;
    for (let a = r; a < n; a += value) {
      if (base[a]) q.push(a);
      const minA = a - count * value;
      while (head < q.length && q[head] < minA) head++;
      if (head < q.length) out[a] = 1;
    }
  }
}

function removalFewest(amount, counts) {
  if (amount === 0) return [];
  const denoms = DENOMS.slice().sort((a, b) => b.cents - a.cents);
  const n = denoms.length;
  const pieces = Array.from({ length: n + 1 }, () => new Int32Array(amount + 1).fill(-1));
  const choice = Array.from({ length: n }, () => new Int16Array(amount + 1));
  pieces[n][0] = 0;
  for (let i = n - 1; i >= 0; i--) {
    fewestLayer(pieces[i + 1], denoms[i].cents, counts[denoms[i].id], pieces[i], choice[i], amount);
  }
  if (pieces[0][amount] < 0) return null;
  const items = [];
  let rem = amount;
  for (let i = 0; i < n; i++) {
    const k = choice[i][rem];
    if (k > 0) {
      items.push({ id: denoms[i].id, qty: k, cents: k * denoms[i].cents });
    }
    rem -= k * denoms[i].cents;
  }
  if (rem !== 0) return null;
  return items;
}

function fewestLayer(nextPieces, value, count, outPieces, outChoice, amount) {
  const cap = count > 0 ? count : 0;
  for (let r = 0; r < value && r <= amount; r++) {
    const deque = [];
    let head = 0;
    const steps = Math.floor((amount - r) / value);
    for (let s = 0; s <= steps; s++) {
      const amt = r + s * value;
      const sub = amt <= amount ? nextPieces[amt] : -1;
      if (sub >= 0) {
        const key = sub - s;
        while (deque.length > head) {
          const bs = deque[deque.length - 1];
          const bKey = nextPieces[r + bs * value] - bs;
          if (bKey > key) deque.pop();
          else break;
        }
        deque.push(s);
      }
      const minS = s - cap;
      while (head < deque.length && deque[head] < minS) head++;
      if (head >= deque.length) {
        outPieces[amt] = -1;
        outChoice[amt] = 0;
      } else {
        const j = deque[head];
        const k = s - j;
        outPieces[amt] = nextPieces[r + j * value] + k;
        outChoice[amt] = k;
      }
    }
  }
  for (let a = 0; a <= amount; a++) {
    if (outPieces[a] === -1 && nextPieces[a] >= 0 && cap === 0) {
      outPieces[a] = nextPieces[a];
      outChoice[a] = 0;
    }
  }
}

function removalPreferMost(amount, counts, low) {
  if (amount === 0) return [];
  const avoid = low || {};
  if (DENOMS.some((d) => avoid[d.id])) {
    const blocked = { ...counts };
    for (const d of DENOMS) if (avoid[d.id]) blocked[d.id] = 0;
    const avoided = removalPreferMost(amount, blocked);
    if (avoided) return avoided;
  }
  const denoms = DENOMS.slice().sort((a, b) => {
    const la = avoid[a.id] ? 1 : 0;
    const lb = avoid[b.id] ? 1 : 0;
    if (la !== lb) return la - lb;
    const diff = counts[b.id] - counts[a.id];
    if (diff) return diff;
    return b.cents - a.cents;
  });
  const n = denoms.length;
  const can = Array.from({ length: n + 1 }, () => new Uint8Array(amount + 1));
  can[n][0] = 1;
  for (let i = n - 1; i >= 0; i--) {
    orBounded(can[i + 1], denoms[i].cents, counts[denoms[i].id], can[i]);
  }
  if (!can[0][amount]) return null;
  const items = [];
  let rem = amount;
  for (let i = 0; i < n; i++) {
    const v = denoms[i].cents;
    let k = Math.min(counts[denoms[i].id], Math.floor(rem / v));
    const next = can[i + 1];
    while (k > 0 && !next[rem - k * v]) k--;
    if (!next[rem - k * v]) return null;
    if (k > 0) items.push({ id: denoms[i].id, qty: k, cents: k * v });
    rem -= k * v;
  }
  if (rem !== 0) return null;
  items.sort((a, b) => DENOM_BY_ID[b.id].cents - DENOM_BY_ID[a.id].cents);
  return items;
}

function solveLoan(amount, units, weights, objective) {
  if (amount === 0) return [];
  if (amount < 0) return null;
  const g = units.reduce((g, u) => gcd(g, u.value), 0);
  if (!g || amount % g !== 0) return null;
  const target = amount / g;
  const scaled = units.map((u) => u.value / g);
  const w = units.map((u) => weights[u.id] || 0);
  const best = new Array(target + 1).fill(null);
  best[0] = emptyCombo(units.length);

  for (let ui = 0; ui < units.length; ui++) {
    const vg = scaled[ui];
    if (vg <= 0) continue;
    for (let a = vg; a <= target; a++) {
      const prev = best[a - vg];
      if (!prev) continue;
      const cand = addUnit(prev, ui, w[ui], units);
      if (!best[a] || loanBetter(cand, best[a], objective)) best[a] = cand;
    }
  }
  const won = best[target];
  if (!won) return null;
  return comboToItems(won, units);
}

function emptyCombo(n) {
  return { cost: 0, pieces: 0, mix: 1, qty: new Uint16Array(n) };
}

function addUnit(prev, ui, weight, units) {
  const qty = prev.qty.slice();
  qty[ui] += 1;
  let pieces = 0;
  let rolls = 0;
  let bills = 0;
  for (let i = 0; i < qty.length; i++) {
    pieces += qty[i];
    if (!qty[i]) continue;
    if (units[i].kind === "bill") bills += qty[i];
    else rolls += qty[i];
  }
  return {
    cost: prev.cost + weight,
    pieces,
    mix: rolls > 0 && bills > 0 ? 0 : 1,
    qty,
  };
}

function loanBetter(a, b, objective) {
  if (objective === "few") {
    if (a.pieces !== b.pieces) return a.pieces < b.pieces;
    if (a.mix !== b.mix) return a.mix < b.mix;
    if (a.cost !== b.cost) return a.cost < b.cost;
  } else {
    if (a.cost !== b.cost) return a.cost < b.cost;
    if (a.pieces !== b.pieces) return a.pieces < b.pieces;
    if (a.mix !== b.mix) return a.mix < b.mix;
  }
  for (let i = 0; i < a.qty.length; i++) {
    if (a.qty[i] !== b.qty[i]) return a.qty[i] > b.qty[i];
  }
  return false;
}

function comboToItems(combo, units) {
  const items = [];
  for (let i = 0; i < units.length; i++) {
    const qty = combo.qty[i];
    if (qty > 0) items.push({ id: units[i].id, qty, cents: qty * units[i].value });
  }
  return items;
}

function sameItems(a, b) {
  if (a.length !== b.length) return false;
  const map = new Map(a.map((it) => [it.id, it.qty]));
  for (const it of b) {
    if (map.get(it.id) !== it.qty) return false;
    map.delete(it.id);
  }
  return map.size === 0;
}

function planKey(removal, loan) {
  const r = removal.map((it) => it.id + ":" + it.qty).sort().join(",");
  const l = loan.map((it) => it.id + ":" + it.qty).sort().join("|");
  return r + ">" + l;
}

function buildAlternatives(ctx) {
  const alt = [];
  const seen = new Set([planKey(ctx.removal, ctx.loan)]);

  const few = solveLoan(ctx.shortfall + ctx.removalCents, ctx.units, ctx.kept, "few");
  if (few && !sameItems(few, ctx.loan)) {
    pushAlt(alt, seen, ctx.removal, few);
  }

  const pool = topLoans(ctx.shortfall + ctx.removalCents, ctx.units, ctx.kept, 6);
  for (const loan of pool) {
    if (alt.length >= 2) break;
    if (!sameItems(loan, ctx.loan)) pushAlt(alt, seen, ctx.removal, loan);
  }

  if (alt.length < 2) {
    const can = reachableCounts(ctx.counts, ctx.countedCents);
    const loanable = ctx.loanable;
    let found = 0;
    for (let r = ctx.removalCents + 1; r <= ctx.countedCents && found < 6 && alt.length < 2; r++) {
      const loanCents = ctx.shortfall + r;
      if (loanCents > TARGET_CENTS || !can[r] || !loanable[loanCents]) continue;
      found++;
      const removal = removalFewest(r, ctx.counts);
      if (!removal) continue;
      const kept = subtractCounts(ctx.counts, removal);
      const loan = solveLoan(loanCents, ctx.units, kept, "restock");
      if (!loan) continue;
      pushAlt(alt, seen, removal, loan);
    }
  }

  return alt.slice(0, 2).map((p) => ({
    removal: p.removal,
    removalCents: p.removal.reduce((s, it) => s + it.cents, 0),
    loan: p.loan,
    loanCents: p.loan.reduce((s, it) => s + it.cents, 0),
  }));
}

function pushAlt(alt, seen, removal, loan) {
  const key = planKey(removal, loan);
  if (seen.has(key)) return;
  const removalCents = removal.reduce((s, it) => s + it.cents, 0);
  const loanCents = loan.reduce((s, it) => s + it.cents, 0);
  seen.add(key);
  alt.push({ removal, loan, removalCents, loanCents });
}

function topLoans(amount, units, weights, k) {
  if (amount <= 0) return [];
  const g = units.reduce((acc, u) => gcd(acc, u.value), 0);
  if (!g || amount % g !== 0) return [];
  const target = amount / g;
  const scaled = units.map((u) => u.value / g);
  const w = units.map((u) => weights[u.id] || 0);
  const buckets = Array.from({ length: target + 1 }, () => []);
  buckets[0].push(emptyCombo(units.length));

  for (let ui = 0; ui < units.length; ui++) {
    const vg = scaled[ui];
    if (vg <= 0) continue;
    for (let a = vg; a <= target; a++) {
      const prevs = buckets[a - vg];
      for (let p = 0; p < prevs.length; p++) {
        const cand = addUnit(prevs[p], ui, w[ui], units);
        insertCombo(buckets[a], cand, k);
      }
    }
  }
  return buckets[target].map((c) => comboToItems(c, units));
}

function insertCombo(list, cand, k) {
  for (let i = 0; i < list.length; i++) {
    if (sameQty(list[i].qty, cand.qty)) return;
  }
  let idx = list.length;
  for (let i = 0; i < list.length; i++) {
    if (loanBetter(cand, list[i], "restock")) {
      idx = i;
      break;
    }
  }
  if (idx >= k) return;
  list.splice(idx, 0, cand);
  if (list.length > k) list.pop();
}

function sameQty(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
