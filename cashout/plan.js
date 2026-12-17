/**
 * Farm Boy till cashout. Every amount is integer cents.
 *
 * The float target is exactly $200.00. The cashier counts pieces only.
 * Big bills are not part of the float. Unopened coin rolls in the till
 * count toward the float and stay sealed unless nothing else can make the drop.
 *
 * Under $200, the loan may contain only $5 bills and standard coin rolls
 * (5¢ $2, 10¢ $5, 25¢ $10, $1 $25, $2 $50). Each coin is at most one roll.
 * A coin is low when it has no sealed roll and fewer than 15 loose coins.
 * Low coins are considered one roll at a time, neediest count first, as long
 * as that roll does not add more than $10 to the drop. $1 and $2 rolls also
 * have to fit the shortfall with at most a $10 overshoot. $5 bills fill
 * whatever is left. A second roll of the same coin is never used.
 *
 * The drop is the smallest amount of till cash that makes
 * till − drop + loan = $200.00. Plenty of loose coins are pulled before
 * $5 bills. Low coins and coins a roll is being requested for are used only
 * when the rest of the till cannot make that drop.
 */

export const TARGET_CENTS = 20000;
export const LOW_LOOSE = 15;
/** Largest extra drop an auto-selected roll may add. */
export const AUTO_DROP_SLACK_CENTS = 1000;

export const DENOMS = [
  { id: "b5", cents: 500, name: "$5", title: "$5 bills", hint: "Loose bills", noun: "$5 bill", plural: "$5 bills", mark: "$5", markClass: "bill" },
  { id: "c200", cents: 200, name: "$2", title: "$2 coins", hint: "Toonie", noun: "$2 coin", plural: "$2 coins", mark: "$2", markClass: "gold", rollCoins: 25, rollCents: 5000 },
  { id: "c100", cents: 100, name: "$1", title: "$1 coins", hint: "Loonie", noun: "$1 coin", plural: "$1 coins", mark: "$1", markClass: "gold", rollCoins: 25, rollCents: 2500 },
  { id: "c25", cents: 25, name: "25¢", title: "25¢ coins", hint: "Quarter", noun: "25¢ coin", plural: "25¢ coins", mark: "25¢", markClass: "silver", rollCoins: 40, rollCents: 1000 },
  { id: "c10", cents: 10, name: "10¢", title: "10¢ coins", hint: "Dime", noun: "10¢ coin", plural: "10¢ coins", mark: "10¢", markClass: "silver", rollCoins: 50, rollCents: 500 },
  { id: "c5", cents: 5, name: "5¢", title: "5¢ coins", hint: "Nickel", noun: "5¢ coin", plural: "5¢ coins", mark: "5¢", markClass: "silver", rollCoins: 40, rollCents: 200 },
];

export const BIG_BILLS = [
  { id: "b10", cents: 1000, name: "$10", title: "$10 bills", noun: "$10 bill", plural: "$10 bills", mark: "$10" },
  { id: "b20", cents: 2000, name: "$20", title: "$20 bills", noun: "$20 bill", plural: "$20 bills", mark: "$20" },
  { id: "b50", cents: 5000, name: "$50", title: "$50 bills", noun: "$50 bill", plural: "$50 bills", mark: "$50" },
  { id: "b100", cents: 10000, name: "$100", title: "$100 bills", noun: "$100 bill", plural: "$100 bills", mark: "$100" },
];

/** Smallest coin first. Ties between low coins break in this order. */
const COIN_IDS = ["c5", "c10", "c25", "c100", "c200"];
const SMALL_ROLL = new Set(["c5", "c10", "c25"]);
const LOOSE_CAP = 999;
const ROLL_CAP = 40;
const LOAN_CAP = 1;
const BIG_CAP = 200;

const DENOM_BY_ID = Object.fromEntries(DENOMS.map((d) => [d.id, d]));
const ROLL_CENTS = Object.fromEntries(COIN_IDS.map((id) => [id, DENOM_BY_ID[id].rollCents]));
const DISPLAY_ORDER = { b5: 0, c200: 1, c100: 2, c25: 3, c10: 4, c5: 5 };

export function formatMoney(cents) {
  const neg = cents < 0;
  const n = Math.abs(Math.trunc(cents));
  const c = String(n % 100).padStart(2, "0");
  const dollars = String(Math.floor(n / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (neg ? "-$" : "$") + dollars + "." + c;
}

export function isLowCoin(looseCount, unopenedRolls) {
  return (unopenedRolls || 0) === 0 && (looseCount || 0) < LOW_LOOSE;
}

export function lowCoinIds(counts, unopened) {
  const c = normalizeCounts(counts);
  const u = normalizeUnopened(unopened);
  return COIN_IDS
    .filter((id) => isLowCoin(c[id], u[id]))
    .sort((a, b) => c[a] - c[b] || COIN_IDS.indexOf(a) - COIN_IDS.indexOf(b));
}

export function tillCents(counts, unopened) {
  const c = normalizeCounts(counts);
  const u = normalizeUnopened(unopened);
  return looseCents(c) + sealedCents(u);
}

export function bigBillCents(big) {
  const b = normalizeBig(big);
  return BIG_BILLS.reduce((sum, d) => sum + b[d.id] * d.cents, 0);
}

export function equationText(plan) {
  const mark = plan.ok ? " ✓" : "";
  return `Till ${formatMoney(plan.tillCents)} − Drop ${formatMoney(plan.dropCents)} + Loan ${formatMoney(plan.loanCents)} = $200.00${mark}`;
}

/**
 * @param {object} input
 * @param {object} input.counts Loose piece counts: b5, c200, c100, c25, c10, c5.
 * @param {object} [input.unopened] Sealed rolls already in the till.
 * @param {object} [input.loanRolls] Locked loan-roll counts. Missing keys stay on auto.
 */
export function planCashout(input = {}) {
  const counts = normalizeCounts(input.counts);
  const unopened = normalizeUnopened(input.unopened);
  const locks = normalizeLocks(input.loanRolls);
  const loose = looseCents(counts);
  const sealed = sealedCents(unopened);
  const till = loose + sealed;
  const shortfall = TARGET_CENTS - till;
  const lowIds = lowCoinIds(counts, unopened);
  const reach = buildReach(counts, unopened);

  const base = { counts, unopened, tillCents: till, looseCents: loose, sealedCents: sealed, shortfallCents: shortfall, lowIds };

  if (shortfall === 0) {
    return finish({ ...base, status: "exact", dropCents: 0, loanQty: zeroRolls() });
  }

  if (shortfall < 0) {
    const dropCents = -shortfall;
    const drop = composeDrop(dropCents, counts, unopened, zeroRolls());
    if (!drop) return impossible(base, "over");
    return finish({ ...base, status: "over", dropCents, loanQty: zeroRolls(), drop });
  }

  const loanQty = chooseLoanRolls(counts, unopened, shortfall, locks, lowIds, reach);
  const rollCents = loanRollCents(loanQty);
  const dropCents = bestDrop(shortfall, rollCents, reach);
  if (dropCents == null) return impossible(base, "short", loanQty, locks);
  const drop = composeDrop(dropCents, counts, unopened, loanQty);
  if (!drop) return impossible(base, "short", loanQty, locks);
  return finish({ ...base, status: "short", dropCents, loanQty, locks, drop });
}

function finish(p) {
  const loanQty = p.loanQty;
  const rollCents = loanRollCents(loanQty);
  const loanCents = p.shortfallCents + p.dropCents;
  const billCents = loanCents - rollCents;
  if (billCents < 0 || billCents % 500 !== 0) {
    throw new Error("loan is not rolls plus $5 bills");
  }
  const drop = sortDrop(p.drop || []);
  const dropSum = drop.reduce((sum, it) => sum + it.cents, 0);
  if (dropSum !== p.dropCents) throw new Error("drop pieces do not add up");
  const loanRolls = COIN_IDS.map((id) => ({
    id,
    qty: loanQty[id],
    cents: loanQty[id] * ROLL_CENTS[id],
    low: p.lowIds.includes(id),
    locked: !!(p.locks && p.locks[id]),
    auto: !(p.locks && p.locks[id]) && loanQty[id] > 0,
  }));
  const plan = {
    ok: true,
    status: p.status,
    tillCents: p.tillCents,
    looseCents: p.looseCents,
    sealedCents: p.sealedCents,
    shortfallCents: p.shortfallCents,
    dropCents: p.dropCents,
    loanCents,
    drop,
    loanRolls,
    loanBills: { qty: billCents / 500, cents: billCents },
    lowIds: p.lowIds,
    counts: p.counts,
    unopened: p.unopened,
  };
  if (p.tillCents - p.dropCents + loanCents !== TARGET_CENTS) {
    throw new Error("plan invariant failed");
  }
  return plan;
}

function impossible(base, status, loanQty = zeroRolls(), locks = null) {
  return {
    ok: false,
    reason: "impossible",
    status,
    tillCents: base.tillCents,
    looseCents: base.looseCents,
    sealedCents: base.sealedCents,
    shortfallCents: base.shortfallCents,
    dropCents: 0,
    loanCents: 0,
    drop: [],
    loanRolls: COIN_IDS.map((id) => ({
      id,
      qty: loanQty[id] || 0,
      cents: (loanQty[id] || 0) * ROLL_CENTS[id],
      low: base.lowIds.includes(id),
      locked: !!(locks && locks[id]),
      auto: false,
    })),
    loanBills: { qty: 0, cents: 0 },
    lowIds: base.lowIds,
    counts: base.counts,
    unopened: base.unopened,
  };
}

function chooseLoanRolls(counts, unopened, shortfall, locks, lowIds, reach) {
  const qty = zeroRolls();
  for (const id of COIN_IDS) {
    if (locks[id]) qty[id] = locks[id].qty > 0 ? 1 : 0;
  }
  let rollCents = loanRollCents(qty);
  let prevDrop = bestDrop(shortfall, rollCents, reach);

  for (const id of lowIds) {
    if (locks[id]) continue;
    const value = ROLL_CENTS[id];
    const nextDrop = bestDrop(shortfall, rollCents + value, reach);
    if (nextDrop == null) continue;
    if (!acceptAutoRoll(id, shortfall, rollCents, value, prevDrop, nextDrop)) continue;
    qty[id] = 1;
    rollCents += value;
    prevDrop = nextDrop;
  }
  return qty;
}

function acceptAutoRoll(id, shortfall, rollCents, value, prevDrop, nextDrop) {
  const extra = nextDrop - (prevDrop == null ? 0 : prevDrop);
  if (extra > AUTO_DROP_SLACK_CENTS) return false;
  if (!SMALL_ROLL.has(id)) {
    const overshoot = Math.max(0, rollCents + value - shortfall);
    if (overshoot > AUTO_DROP_SLACK_CENTS) return false;
  }
  return true;
}

function bestDrop(shortfall, rollCents, reach) {
  const base = mathematicalMinDrop(shortfall, rollCents);
  if (base > reach.allMax) return null;
  if (base <= reach.looseMax) {
    for (let d = base; d <= reach.looseMax; d += 500) {
      if (reach.loose[d]) return d;
    }
  }
  for (let d = base; d <= reach.allMax; d += 500) {
    if (reach.all[d]) return d;
  }
  return null;
}

/** Smallest non-negative drop that lets rolls + $5 bills cover the shortfall. */
function mathematicalMinDrop(shortfall, rollCents) {
  if (rollCents >= shortfall) return rollCents - shortfall;
  const rem = (shortfall - rollCents) % 500;
  return rem === 0 ? 0 : 500 - rem;
}

function buildReach(counts, unopened) {
  const loose = everyLoose(counts);
  const rolls = sealedSources(unopened);
  const looseMax = capacity(loose);
  const allMax = looseMax + capacity(rolls);
  return {
    looseMax,
    allMax,
    loose: reachable(loose, looseMax),
    all: reachable(loose.concat(rolls), allMax),
  };
}

function composeDrop(amount, counts, unopened, loanQty) {
  if (amount === 0) return [];
  const plenty = coinSources(counts, (id) => counts[id] >= LOW_LOOSE && !(loanQty[id] > 0));
  const scarce = coinSources(counts, (id) => counts[id] > 0 && (counts[id] < LOW_LOOSE || loanQty[id] > 0));
  const bills = billSource(counts);
  const rolls = sealedSources(unopened);

  const coinsOnly = composeGreedy(amount, plenty);
  if (coinsOnly) return coinsOnly;

  const withBills = plenty.concat(bills);
  const coinAndBills = composeGreedy(amount, withBills);
  if (coinAndBills) return coinAndBills;

  const withScarce = composeMinExtra(amount, withBills, scarce);
  if (withScarce) return withScarce;

  return composeMinExtra(amount, withBills.concat(scarce), rolls);
}

function coinSources(counts, pred) {
  const out = [];
  for (const id of ["c200", "c100", "c25", "c10", "c5"]) {
    if (!pred(id) || counts[id] <= 0) continue;
    out.push({ id, unit: DENOM_BY_ID[id].cents, max: counts[id], kind: "loose" });
  }
  out.sort((a, b) => b.unit - a.unit || b.max - a.max);
  return out;
}

function billSource(counts) {
  if (counts.b5 <= 0) return [];
  return [{ id: "b5", unit: 500, max: counts.b5, kind: "loose" }];
}

function everyLoose(counts) {
  return coinSources(counts, () => true).concat(billSource(counts));
}

function sealedSources(unopened) {
  const out = [];
  for (const id of COIN_IDS) {
    if (unopened[id] > 0) out.push({ id, unit: ROLL_CENTS[id], max: unopened[id], kind: "roll" });
  }
  return out;
}

function capacity(sources) {
  let sum = 0;
  for (const s of sources) sum += s.unit * s.max;
  return sum;
}

function composeMinExtra(amount, primary, extra) {
  if (extra.length === 0) return null;
  const primaryMax = Math.min(amount, capacity(primary));
  const extraMax = Math.min(amount, capacity(extra));
  const primaryCan = reachable(primary, primaryMax);
  const extraCan = reachable(extra, extraMax);
  for (let s = 0; s <= extraMax; s++) {
    const rest = amount - s;
    if (rest < 0 || rest > primaryMax) continue;
    if (!extraCan[s] || !primaryCan[rest]) continue;
    const primaryItems = rest === 0 ? [] : composeGreedy(rest, primary);
    const extraItems = s === 0 ? [] : composeGreedy(s, extra);
    if (rest !== 0 && !primaryItems) continue;
    if (s !== 0 && !extraItems) continue;
    return (primaryItems || []).concat(extraItems || []);
  }
  return null;
}

function composeGreedy(amount, sources) {
  if (amount === 0) return [];
  if (!sources.length) return null;
  const n = sources.length;
  const can = Array.from({ length: n + 1 }, () => new Uint8Array(amount + 1));
  can[n][0] = 1;
  for (let i = n - 1; i >= 0; i--) {
    const s = sources[i];
    if (s.max <= 0) can[i].set(can[i + 1]);
    else orBounded(can[i + 1], s.unit, s.max, can[i]);
  }
  if (!can[0][amount]) return null;
  const items = [];
  let rem = amount;
  for (let i = 0; i < n; i++) {
    const s = sources[i];
    let k = Math.min(s.max, Math.floor(rem / s.unit));
    while (k > 0 && !can[i + 1][rem - k * s.unit]) k--;
    if (!can[i + 1][rem - k * s.unit]) return null;
    if (k > 0) items.push({ id: s.id, qty: k, cents: k * s.unit, kind: s.kind, unit: s.unit });
    rem -= k * s.unit;
  }
  return rem === 0 ? items : null;
}

function reachable(sources, max) {
  let dp = new Uint8Array(max + 1);
  dp[0] = 1;
  for (const s of sources) {
    if (s.max <= 0 || s.unit <= 0) continue;
    const next = new Uint8Array(max + 1);
    orBounded(dp, s.unit, s.max, next);
    dp = next;
  }
  return dp;
}

/** out[a] = 1 when some k in 0..count has base[a - k * value] set. */
function orBounded(base, value, count, out) {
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

function sortDrop(items) {
  return items.slice().sort((a, b) => {
    const order = (DISPLAY_ORDER[a.id] ?? 9) - (DISPLAY_ORDER[b.id] ?? 9);
    if (order) return order;
    return (a.kind === "roll" ? 1 : 0) - (b.kind === "roll" ? 1 : 0);
  });
}

function zeroRolls() {
  return Object.fromEntries(COIN_IDS.map((id) => [id, 0]));
}

function loanRollCents(qty) {
  let sum = 0;
  for (const id of COIN_IDS) sum += qty[id] * ROLL_CENTS[id];
  return sum;
}

function looseCents(counts) {
  let sum = 0;
  for (const d of DENOMS) sum += counts[d.id] * d.cents;
  return sum;
}

function sealedCents(unopened) {
  let sum = 0;
  for (const id of COIN_IDS) sum += unopened[id] * ROLL_CENTS[id];
  return sum;
}

function normalizeCounts(raw) {
  const out = {};
  for (const d of DENOMS) out[d.id] = clamp(raw && raw[d.id], LOOSE_CAP);
  return out;
}

function normalizeUnopened(raw) {
  const out = {};
  for (const id of COIN_IDS) out[id] = clamp(raw && raw[id], ROLL_CAP);
  return out;
}

function normalizeBig(raw) {
  const out = {};
  for (const d of BIG_BILLS) out[d.id] = clamp(raw && raw[d.id], BIG_CAP);
  return out;
}

function normalizeLocks(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const id of COIN_IDS) {
    if (!Object.prototype.hasOwnProperty.call(raw, id)) continue;
    const n = raw[id];
    if (n == null || !Number.isFinite(Number(n))) continue;
    out[id] = { qty: clamp(n, LOAN_CAP) };
  }
  return out;
}

function clamp(n, max) {
  n = Number.isFinite(Number(n)) ? Math.floor(Number(n)) : 0;
  if (n < 0) return 0;
  if (n > max) return max;
  return n;
}
