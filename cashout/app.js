import {
  DEFAULT_ROLLS,
  DENOMS,
  TARGET_CENTS,
  formatMoney,
  parseMoneyToCents,
  planCashout,
} from "./plan.js";

const KEY = "cashout.v1";
const COIN_IDS = ["c200", "c100", "c25", "c10", "c5"];
const CHIPS = [
  [5000, "+$50"],
  [2500, "+$25"],
  [1000, "+$10"],
  [500, "+$5"],
  [200, "+$2"],
];

const DENOM_META = {
  b5: { title: "$5 bills", hint: "Loaned one at a time", mark: "$5", markClass: "bill" },
  c200: { title: "$2 coins", hint: "Toonie", mark: "$2", markClass: "gold" },
  c100: { title: "$1 coins", hint: "Loonie", mark: "$1", markClass: "gold" },
  c25: { title: "25¢ coins", hint: "Quarter", mark: "25¢", markClass: "silver" },
  c10: { title: "10¢ coins", hint: "Dime", mark: "10¢", markClass: "silver" },
  c5: { title: "5¢ coins", hint: "Nickel", mark: "5¢", markClass: "silver" },
};

const state = loadState();
const inputs = {};
const lowButtons = {};

const dock = document.getElementById("dock");
const dockTotal = document.getElementById("dockTotal");
const dockSub = document.getElementById("dockSub");
const dockDelta = document.getElementById("dockDelta");
const dockBtn = document.getElementById("dockBtn");
const screenCount = document.getElementById("screenCount");
const screenPlan = document.getElementById("screenPlan");
const planBody = document.getElementById("planBody");
const extraList = document.getElementById("extraList");
const extraWarn = document.getElementById("extraWarn");
const extraError = document.getElementById("extraError");
const customExtra = document.getElementById("customExtra");
const settingsSheet = document.getElementById("settingsSheet");
const confirmSheet = document.getElementById("confirmSheet");
const rollError = document.getElementById("rollError");

buildRows();
buildChips();
buildRollFields();
renderExtras();
showScreen(state.screen, { scroll: false });
refreshNumbers();
pinDock();
measureDock();

document.getElementById("extraForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cents = parseMoneyToCents(customExtra.value);
  if (cents == null) {
    extraError.hidden = false;
    extraError.textContent = "Enter a dollar amount like 12.50.";
    return;
  }
  extraError.hidden = true;
  extraError.textContent = "";
  state.extras.push(cents);
  customExtra.value = "";
  state.pick = 0;
  renderExtras();
  refreshNumbers();
});

document.getElementById("settingsBtn").addEventListener("click", () => openSheet(settingsSheet));
document.getElementById("resetBtn").addEventListener("click", () => openSheet(confirmSheet));
document.getElementById("settingsDone").addEventListener("click", () => {
  commitRolls();
  closeSheets();
});
document.getElementById("rollsDefault").addEventListener("click", () => {
  state.rolls = { ...DEFAULT_ROLLS };
  state.pick = 0;
  fillRollInputs();
  rollError.hidden = true;
  refreshNumbers();
  if (state.screen === "plan") renderPlan();
});
document.getElementById("confirmCancel").addEventListener("click", closeSheets);
document.getElementById("confirmClear").addEventListener("click", () => {
  for (const d of DENOMS) {
    state.counts[d.id] = 0;
    state.low[d.id] = false;
  }
  state.extras = [];
  state.pick = 0;
  state.screen = "count";
  for (const d of DENOMS) {
    inputs[d.id].value = "0";
    syncLowButton(d.id);
  }
  customExtra.value = "";
  extraError.hidden = true;
  renderExtras();
  closeSheets();
  showScreen("count");
  refreshNumbers();
});

dockBtn.addEventListener("click", () => {
  if (state.screen === "count") showScreen("plan");
  else showScreen("count");
});

for (const sheet of [settingsSheet, confirmSheet]) {
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) closeSheets();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSheets();
});

if (window.visualViewport) {
  visualViewport.addEventListener("resize", pinDock);
  visualViewport.addEventListener("scroll", pinDock);
}
window.addEventListener("resize", () => {
  pinDock();
  measureDock();
});

function loadState() {
  const fresh = () => ({
    counts: Object.fromEntries(DENOMS.map((d) => [d.id, 0])),
    extras: [],
    rolls: { ...DEFAULT_ROLLS },
    low: Object.fromEntries(DENOMS.map((d) => [d.id, false])),
    screen: "count",
    pick: 0,
  });
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!raw || typeof raw !== "object") return fresh();
    const next = fresh();
    for (const d of DENOMS) {
      const n = Number(raw.counts?.[d.id]);
      if (Number.isFinite(n) && n >= 0) next.counts[d.id] = Math.min(9999, Math.floor(n));
    }
    if (Array.isArray(raw.extras)) {
      next.extras = raw.extras
        .map((n) => Math.trunc(Number(n)))
        .filter((n) => n > 0 && n <= 99999)
        .slice(0, 40);
    }
    for (const id of COIN_IDS) {
      const n = Number(raw.rolls?.[id]);
      if (Number.isFinite(n) && n > 0 && n <= 100000) next.rolls[id] = Math.floor(n);
    }
    for (const d of DENOMS) next.low[d.id] = raw.low?.[d.id] === true;
    next.screen = raw.screen === "plan" ? "plan" : "count";
    return next;
  } catch {
    return fresh();
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      counts: state.counts,
      extras: state.extras,
      rolls: state.rolls,
      low: state.low,
      screen: state.screen,
    }));
  } catch {
    /* private mode or a full disk: the count still works for this visit */
  }
}

function h(tag, attrs, kids) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value);
    }
  }
  for (const kid of kids ? [].concat(kids) : []) {
    if (kid == null) continue;
    node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

function buildRows() {
  const root = document.getElementById("rows");
  for (const d of DENOMS) {
    const meta = DENOM_META[d.id];
    const minus = h("button", {
      type: "button",
      class: "step is-zero",
      "data-step": "-1",
      "aria-label": `Remove one ${meta.title.replace(/s$/, "")}`,
      text: "−",
    });
    const plus = h("button", {
      type: "button",
      class: "step",
      "data-step": "1",
      "aria-label": `Add one ${meta.title.replace(/s$/, "")}`,
      text: "+",
    });
    const input = h("input", {
      class: "qty",
      type: "text",
      inputmode: "numeric",
      pattern: "[0-9]*",
      enterkeyhint: "done",
      autocomplete: "off",
      autocapitalize: "none",
      autocorrect: "off",
      spellcheck: "false",
      "aria-label": `Number of ${meta.title}`,
      value: String(state.counts[d.id]),
    });
    inputs[d.id] = input;
    const lowBtn = h("button", {
      type: "button",
      class: "low-toggle",
      "data-low": d.id,
      "aria-pressed": state.low[d.id] ? "true" : "false",
      "aria-label": `Low on ${meta.mark}`,
      text: state.low[d.id] ? "Low on" : "Low",
    });
    lowButtons[d.id] = lowBtn;
    syncLowButton(d.id);
    lowBtn.addEventListener("pointerdown", (e) => e.preventDefault());
    lowBtn.addEventListener("click", () => {
      state.low[d.id] = !state.low[d.id];
      state.pick = 0;
      syncLowButton(d.id);
      refreshNumbers();
      if (state.screen === "plan") renderPlan();
    });
    const line = h("div", { class: "line-value", "data-line": d.id, text: "$0.00" });
    const row = h("article", { class: `row${state.low[d.id] ? " is-low" : ""}`, "data-denom": d.id }, [
      h("div", { class: "row-top" }, [
        h("span", { class: `mark ${meta.markClass}`, "aria-hidden": "true", text: meta.mark }),
        h("div", { class: "row-name" }, [
          h("div", { class: "name", text: meta.title }),
          h("div", { class: "hint", text: meta.hint }),
        ]),
        lowBtn,
        line,
      ]),
      h("div", { class: "stepper" }, [minus, input, plus]),
    ]);
    root.append(row);

    const bump = (delta) => {
      const next = Math.max(0, Math.min(9999, state.counts[d.id] + delta));
      state.counts[d.id] = next;
      input.value = String(next);
      state.pick = 0;
      refreshNumbers();
    };
    for (const btn of [minus, plus]) {
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
      });
      btn.addEventListener("click", () => bump(btn === plus ? 1 : -1));
    }
    input.addEventListener("input", () => {
      const cleaned = input.value.replace(/\D/g, "").slice(0, 4);
      if (cleaned !== input.value) input.value = cleaned;
      state.counts[d.id] = cleaned === "" ? 0 : Math.min(9999, parseInt(cleaned, 10));
      state.pick = 0;
      refreshNumbers();
    });
    input.addEventListener("blur", () => {
      input.value = String(state.counts[d.id]);
    });
    input.addEventListener("focus", () => keepAboveDock(input));
  }
}

function buildChips() {
  const root = document.getElementById("chips");
  for (const [cents, label] of CHIPS) {
    const btn = h("button", { type: "button", class: "chip", text: label });
    btn.addEventListener("pointerdown", (e) => e.preventDefault());
    btn.addEventListener("click", () => {
      state.extras.push(cents);
      state.pick = 0;
      extraError.hidden = true;
      renderExtras();
      refreshNumbers();
    });
    root.append(btn);
  }
}

function renderExtras() {
  extraList.replaceChildren();
  state.extras.forEach((cents, index) => {
    const label = `Remove ${formatMoney(cents)}`;
    const btn = h("button", { type: "button", class: "text-btn", "aria-label": label, text: "Remove" });
    btn.addEventListener("click", () => {
      state.extras.splice(index, 1);
      state.pick = 0;
      renderExtras();
      refreshNumbers();
    });
    extraList.append(h("div", { class: "extra-row" }, [
      h("span", { class: "extra-amt", text: formatMoney(cents) }),
      btn,
    ]));
  });
}

function syncLowButton(id) {
  const btn = lowButtons[id];
  if (!btn) return;
  const on = !!state.low[id];
  btn.classList.toggle("is-on", on);
  btn.textContent = on ? "Low on" : "Low";
  btn.setAttribute("aria-pressed", on ? "true" : "false");
  btn.closest(".row")?.classList.toggle("is-low", on);
}

function countedCents() {
  return DENOMS.reduce((sum, d) => sum + state.counts[d.id] * d.cents, 0);
}

function extrasCents() {
  return state.extras.reduce((sum, n) => sum + n, 0);
}

function refreshNumbers() {
  const counted = countedCents();
  const extras = extrasCents();
  const net = counted + extras;
  let pieces = 0;
  for (const d of DENOMS) {
    const qty = state.counts[d.id];
    pieces += qty;
    const line = document.querySelector(`[data-line="${d.id}"]`);
    const value = qty * d.cents;
    line.textContent = formatMoney(value);
    line.classList.toggle("on", qty > 0);
    const minus = inputs[d.id].parentElement.querySelector('[data-step="-1"]');
    minus.classList.toggle("is-zero", qty === 0);
  }
  dockTotal.textContent = formatMoney(net);
  const bad = state.extras.filter((n) => n % 5 !== 0);
  if (bad.length) {
    dockSub.textContent = `Not a 5¢ step: ${bad.map(formatMoney).join(", ")}`;
    extraWarn.hidden = false;
    extraWarn.textContent = `Extras have to be in 5¢ steps. ${bad.map(formatMoney).join(", ")} can't be part of an exact $200.00.`;
  } else {
    extraWarn.hidden = true;
    extraWarn.textContent = "";
    dockSub.textContent = extras
      ? `Includes ${formatMoney(extras)} unopened`
      : pieces
        ? `${pieces} ${pieces === 1 ? "piece" : "pieces"} in the till`
        : "Count bills and coins";
  }
  const gap = TARGET_CENTS - net;
  dockDelta.classList.remove("is-short", "is-over", "is-even");
  if (gap > 0) {
    dockDelta.textContent = `Short ${formatMoney(gap)}`;
    dockDelta.classList.add("is-short");
  } else if (gap < 0) {
    dockDelta.textContent = `Over ${formatMoney(-gap)}`;
    dockDelta.classList.add("is-over");
  } else {
    dockDelta.textContent = "Even";
    dockDelta.classList.add("is-even");
  }
  persist();
}

function showScreen(name, opts = {}) {
  state.screen = name === "plan" ? "plan" : "count";
  const plan = state.screen === "plan";
  screenCount.hidden = plan;
  screenPlan.hidden = !plan;
  document.documentElement.dataset.screen = state.screen;
  dockBtn.textContent = plan ? "Back" : "Next";
  if (plan) renderPlan();
  if (opts.scroll !== false) window.scrollTo(0, 0);
  persist();
  measureDock();
}

function renderPlan() {
  const result = planCashout({
    counts: state.counts,
    extras: state.extras,
    rolls: state.rolls,
    low: state.low,
  });
  planBody.replaceChildren();
  if (!result.ok) {
    planBody.append(problemCard(result));
    return;
  }
  const plans = [
    {
      removal: result.removal,
      loan: result.loan,
      removalCents: result.removalCents,
      loanCents: result.loanCents,
      recommended: true,
    },
    ...result.alternatives.map((alt) => ({ ...alt, recommended: false })),
  ];
  if (state.pick >= plans.length) state.pick = 0;
  const active = plans[state.pick];
  planBody.append(statusBanner(result, active));
  if (active.recommended && result.steps.length) planBody.append(stepsList(result.steps));
  planBody.append(slipCard("Take out of the till", active.removal, false));
  const loanSteps = active.recommended ? result.steps.filter((step) => step.id !== "trim" && step.items.length) : [];
  planBody.append(loanSteps.length ? loanStepsCard(loanSteps, active.loan) : slipCard("Get from the office", active.loan, true));
  planBody.append(h("p", { id: "checkLine", class: "check", text: checkText(result, active) }));
  const others = plans.map((p, i) => ({ p, i })).filter((x) => x.i !== state.pick);
  if (!others.length) return;
  const wrap = h("div", { class: "alts" }, [h("h2", { class: "alts-title", text: "Other ways" })]);
  for (const { p, i } of others) wrap.append(altButton(p, i));
  planBody.append(wrap);
}

function problemCard(result) {
  let text;
  if (result.reason === "extras-step") {
    const amounts = (result.badExtras || []).map(formatMoney).join(", ");
    text = `${amounts} is not in 5¢ steps. Rolls and coins move in 5¢ steps, so the till can't hit exactly $200.00 until that changes.`;
  } else if (extrasCents() > TARGET_CENTS && countedCents() < extrasCents() - TARGET_CENTS) {
    text = "The unopened rolls already add up to more than $200, and the drawer doesn't have enough counted cash to take the extra out.";
  } else {
    text = "This mix can't be adjusted to exactly $200.00 with whole rolls and $5 bills. Change the count, or the roll sizes in settings.";
  }
  return h("section", { class: "banner bad" }, [
    h("p", { class: "kicker", text: "Can't balance" }),
    h("h2", { text: "No exact plan" }),
    h("p", { text }),
  ]);
}

function statusBanner(result, active) {
  const kind = result.status;
  const title = kind === "exact"
    ? "Exactly $200.00"
    : kind === "over"
      ? `Over ${formatMoney(result.countedCents + result.extrasCents - TARGET_CENTS)}`
      : `Short ${formatMoney(TARGET_CENTS - result.countedCents - result.extrasCents)}`;
  const marked = !!(active.recommended && result.prioritizing.length && kind !== "exact");
  const detail = kind === "exact"
    ? "Nothing to take out and nothing to get from the office."
    : kind === "over"
      ? (marked ? "Taking the extra from the other denominations." : "Take this out. What's left is $200.00.")
      : marked
        ? "Low denominations first, then $5 bills, then the rest."
        : active.recommended
          ? "Smallest take-out, then a loan of whatever you have least of."
          : "Another way that also lands on $200.00.";
  const kids = [
    h("p", { class: "kicker", text: active.recommended ? "Plan" : "Another way" }),
    h("h2", { text: title }),
    h("p", { text: detail }),
  ];
  if (marked) {
    kids.push(h("p", { id: "prioritize", class: "prioritize", text: `Prioritizing: ${result.prioritizing.join(", ")}` }));
  }
  return h("section", { class: `banner ${kind}` }, kids);
}

function stepsList(steps) {
  const ol = h("ol", { class: "plan-steps", id: "planSteps" });
  for (const step of steps) {
    const names = step.items.map((it) => (step.id === "trim" ? pieceName(it) : loanName(it)));
    const sum = step.items.reduce((total, it) => total + it.cents, 0);
    ol.append(h("li", { text: `${step.title}: ${names.join(", ")} · ${formatMoney(sum)}` }));
  }
  return ol;
}

function loanStepsCard(steps, loan) {
  const card = h("section", { class: "slip" }, [h("h2", { text: "Get from the office" })]);
  for (const step of steps) {
    card.append(h("p", { class: "step-kicker", text: step.title }));
    for (const it of step.items) card.append(loanRow(it));
  }
  const total = loan.reduce((sum, it) => sum + it.cents, 0);
  card.append(h("div", { class: "slip-total" }, [
    h("span", { text: "Total" }),
    h("span", { text: formatMoney(total) }),
  ]));
  return card;
}

function loanRow(it) {
  const label = h("div", {}, [h("span", { class: "slip-label", text: loanName(it) })]);
  if (it.id !== "b5") {
    const coin = DENOMS.find((d) => d.id === it.id);
    const per = state.rolls[it.id] / coin.cents;
    if (Number.isInteger(per)) label.append(h("span", { class: "slip-sub", text: `${per} × ${coin.noun}` }));
  }
  return h("div", { class: "slip-row" }, [
    label,
    h("span", { class: "slip-amt", text: formatMoney(it.cents) }),
  ]);
}

function slipCard(title, items, isLoan) {
  const card = h("section", { class: "slip" }, [h("h2", { text: title })]);
  if (!items.length) {
    card.append(h("p", { class: "slip-empty", text: isLoan ? "Nothing to get." : "Nothing to take out." }));
    return card;
  }
  let total = 0;
  for (const it of items) {
    total += it.cents;
    const label = h("div", {}, [
      h("span", { class: "slip-label", text: isLoan ? loanName(it) : pieceName(it) }),
    ]);
    if (isLoan && it.id !== "b5") {
      const coin = DENOMS.find((d) => d.id === it.id);
      const per = state.rolls[it.id] / coin.cents;
      if (Number.isInteger(per)) {
        label.append(h("span", { class: "slip-sub", text: `${per} × ${coin.noun}` }));
      }
    }
    card.append(h("div", { class: "slip-row" }, [
      label,
      h("span", { class: "slip-amt", text: formatMoney(it.cents) }),
    ]));
  }
  card.append(h("div", { class: "slip-total" }, [
    h("span", { text: "Total" }),
    h("span", { text: formatMoney(total) }),
  ]));
  return card;
}

function pieceName(it) {
  const d = DENOMS.find((x) => x.id === it.id);
  return `${it.qty} × ${it.qty === 1 ? d.noun : d.plural}`;
}

function loanName(it) {
  if (it.id === "b5") return `${it.qty} × ${it.qty === 1 ? "$5 bill" : "$5 bills"}`;
  const d = DENOMS.find((x) => x.id === it.id);
  return `${it.qty} × ${d.name} ${it.qty === 1 ? "roll" : "rolls"}`;
}

function checkText(result, active) {
  return `${formatMoney(result.countedCents)} counted + ${formatMoney(result.extrasCents)} extras − ${formatMoney(active.removalCents)} removed + ${formatMoney(active.loanCents)} loan = $200.00`;
}

function altButton(plan, index) {
  const loanBit = plan.loan.length ? plan.loan.map(loanName).join(", ") : "No loan";
  const outBit = plan.removal.length ? plan.removal.map(pieceName).join(", ") : "Nothing to take out";
  const btn = h("button", { type: "button", class: "alt" }, [
    h("span", { class: "alt-kicker", text: plan.recommended ? "Recommended" : "Also works" }),
    h("span", { class: "alt-main", text: loanBit }),
    h("span", { class: "alt-sub", text: outBit }),
  ]);
  btn.addEventListener("click", () => {
    state.pick = index;
    renderPlan();
    window.scrollTo(0, 0);
  });
  return btn;
}

function buildRollFields() {
  const root = document.getElementById("rollFields");
  for (const id of COIN_IDS) {
    const d = DENOMS.find((x) => x.id === id);
    const input = h("input", {
      type: "text",
      inputmode: "decimal",
      enterkeyhint: "done",
      autocomplete: "off",
      autocapitalize: "none",
      autocorrect: "off",
      spellcheck: "false",
      "data-roll": id,
      "aria-label": `${d.name} roll in dollars`,
      value: dollars(state.rolls[id]),
    });
    input.addEventListener("blur", () => commitRolls());
    const hint = h("div", { class: "roll-hint", "data-roll-hint": id, text: rollHint(id, state.rolls[id]) });
    root.append(h("div", { class: "roll-row" }, [
      h("label", { text: `${d.name} roll` }),
      input,
      hint,
    ]));
  }
}

function fillRollInputs() {
  for (const id of COIN_IDS) {
    const input = document.querySelector(`[data-roll="${id}"]`);
    input.value = dollars(state.rolls[id]);
    document.querySelector(`[data-roll-hint="${id}"]`).textContent = rollHint(id, state.rolls[id]);
  }
}

function commitRolls() {
  let bad = false;
  for (const id of COIN_IDS) {
    const d = DENOMS.find((x) => x.id === id);
    const input = document.querySelector(`[data-roll="${id}"]`);
    const cents = parseMoneyToCents(input.value);
    if (cents == null || cents % d.cents !== 0) {
      bad = true;
      input.value = dollars(state.rolls[id]);
      continue;
    }
    state.rolls[id] = cents;
    input.value = dollars(cents);
    document.querySelector(`[data-roll-hint="${id}"]`).textContent = rollHint(id, cents);
  }
  rollError.hidden = !bad;
  rollError.textContent = bad ? "Each roll has to be a whole number of those coins, like 50.00 or 2.00." : "";
  if (!bad) {
    state.pick = 0;
    refreshNumbers();
    if (state.screen === "plan") renderPlan();
  }
}

function rollHint(id, cents) {
  const d = DENOMS.find((x) => x.id === id);
  if (!cents || cents % d.cents !== 0) return "Whole coins only";
  const n = cents / d.cents;
  return `${n} × ${d.noun}`;
}

function dollars(cents) {
  return (cents / 100).toFixed(2);
}

function openSheet(sheet) {
  if (sheet === settingsSheet) fillRollInputs();
  sheet.hidden = false;
  document.documentElement.classList.add("sheet-open");
}

function closeSheets() {
  settingsSheet.hidden = true;
  confirmSheet.hidden = true;
  document.documentElement.classList.remove("sheet-open");
}

function keepAboveDock(el) {
  const nudge = () => {
    const dockRect = dock.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const pad = 12;
    if (rect.bottom > dockRect.top - pad) {
      window.scrollBy(0, rect.bottom - (dockRect.top - pad));
    } else if (rect.top < 8) {
      window.scrollBy(0, rect.top - 8);
    }
  };
  requestAnimationFrame(nudge);
  setTimeout(nudge, 60);
}

function pinDock() {
  const vv = window.visualViewport;
  if (!vv) return;
  const offset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
  const next = offset ? `${offset}px` : "0px";
  if (dock.style.bottom !== next) dock.style.bottom = next;
}

function measureDock() {
  const h = dock.offsetHeight;
  if (h > 0) document.documentElement.style.setProperty("--dock-h", `${h}px`);
}
