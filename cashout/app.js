import {
  BIG_BILLS,
  DENOMS,
  TARGET_CENTS,
  bigBillCents,
  equationText,
  formatMoney,
  isLowCoin,
  planCashout,
  tillCents,
} from "./plan.js";

const KEY = "cashout.v2";
const COINS = DENOMS.filter((d) => d.rollCents);
const LOOSE_CAP = 999;
const ROLL_CAP = 40;
const BIG_CAP = 200;
const LOAN_CAP = 20;

const state = loadState();
const looseInputs = {};
const rollInputs = {};
const bigInputs = {};
let lastPlan = null;

const dock = document.getElementById("dock");
const dockTotal = document.getElementById("dockTotal");
const dockSub = document.getElementById("dockSub");
const dockDelta = document.getElementById("dockDelta");
const dockBtn = document.getElementById("dockBtn");
const screenCount = document.getElementById("screenCount");
const screenPlan = document.getElementById("screenPlan");
const planBody = document.getElementById("planBody");
const bigBills = document.getElementById("bigBills");
const confirmSheet = document.getElementById("confirmSheet");
const lede = document.getElementById("lede");

buildRows();
buildBigRows();
bigBills.open = state.bigOpen;
applyScreen({ scroll: false });
refreshNumbers();
pinDock();
measureDock();

document.getElementById("resetBtn").addEventListener("click", () => openSheet());
document.getElementById("confirmCancel").addEventListener("click", closeSheet);
document.getElementById("confirmClear").addEventListener("click", clearAll);
dockBtn.addEventListener("click", () => {
  applyScreen({ name: state.screen === "plan" ? "count" : "plan" });
});
bigBills.addEventListener("toggle", () => {
  state.bigOpen = bigBills.open;
  persist();
});
confirmSheet.addEventListener("click", (e) => {
  if (e.target === confirmSheet) closeSheet();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSheet();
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
  const blank = () => ({
    counts: Object.fromEntries(DENOMS.map((d) => [d.id, 0])),
    unopened: Object.fromEntries(COINS.map((d) => [d.id, 0])),
    big: Object.fromEntries(BIG_BILLS.map((d) => [d.id, 0])),
    locks: {},
    screen: "count",
    bigOpen: false,
  });
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!raw || typeof raw !== "object") return blank();
    const next = blank();
    for (const d of DENOMS) next.counts[d.id] = clamp(raw.counts?.[d.id], LOOSE_CAP);
    for (const d of COINS) next.unopened[d.id] = clamp(raw.unopened?.[d.id], ROLL_CAP);
    for (const d of BIG_BILLS) next.big[d.id] = clamp(raw.big?.[d.id], BIG_CAP);
    if (raw.locks && typeof raw.locks === "object") {
      for (const d of COINS) {
        if (!Object.prototype.hasOwnProperty.call(raw.locks, d.id)) continue;
        next.locks[d.id] = clamp(raw.locks[d.id], LOAN_CAP);
      }
    }
    next.screen = raw.screen === "plan" ? "plan" : "count";
    next.bigOpen = raw.bigOpen === true;
    return next;
  } catch {
    return blank();
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      counts: state.counts,
      unopened: state.unopened,
      big: state.big,
      locks: state.locks,
      screen: state.screen,
      bigOpen: state.bigOpen,
    }));
  } catch {
    /* the count still works for this visit */
  }
}

function h(tag, attrs, kids) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value);
    }
  }
  for (const kid of kids ? [].concat(kids) : []) {
    if (kid == null || kid === false) continue;
    node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

function buildRows() {
  const root = document.getElementById("rows");
  for (const d of DENOMS) {
    const looseInput = countInput(`Number of ${d.title}`, state.counts[d.id]);
    looseInputs[d.id] = looseInput;
    const looseMinus = stepButton(-1, `Remove one ${d.noun}`);
    const loosePlus = stepButton(1, `Add one ${d.noun}`);
    const low = d.rollCents ? isLowCoin(state.counts[d.id], state.unopened[d.id]) : false;
    const badge = h("span", {
      class: "badge",
      "data-low-badge": d.id,
      hidden: low ? null : "",
      text: "Low",
    });
    const kids = [
      h("div", { class: "row-top" }, [
        h("span", { class: `mark ${d.markClass}`, "aria-hidden": "true", text: d.mark }),
        h("div", { class: "row-name" }, [
          h("div", { class: "name-line" }, [
            h("span", { class: "name", text: d.title }),
            badge,
          ]),
          h("div", { class: "hint", text: d.hint }),
        ]),
        h("div", { class: "line-value", "data-line": d.id, text: "$0.00" }),
      ]),
      h("div", { class: "stepper", "data-stepper": "loose" }, [looseMinus, looseInput, loosePlus]),
    ];
    if (d.rollCents) {
      const rollInput = countInput(`Unopened ${d.name} rolls`, state.unopened[d.id]);
      rollInput.dataset.unopened = d.id;
      rollInputs[d.id] = rollInput;
      const rollMinus = stepButton(-1, `Remove one unopened ${d.name} roll`);
      const rollPlus = stepButton(1, `Add one unopened ${d.name} roll`);
      wireCount(rollInput, rollMinus, rollPlus, () => state.unopened[d.id], (n) => {
        state.unopened[d.id] = n;
      }, ROLL_CAP);
      kids.push(h("div", { class: "roll-block" }, [
        h("div", { class: "roll-label" }, [
          h("strong", { text: "Unopened rolls" }),
          h("span", { class: "roll-meta", text: `${d.rollCoins} coins · ${formatMoney(d.rollCents)}` }),
        ]),
        h("div", { class: "stepper compact", "data-stepper": "roll" }, [rollMinus, rollInput, rollPlus]),
      ]));
    }
    wireCount(looseInput, looseMinus, loosePlus, () => state.counts[d.id], (n) => {
      state.counts[d.id] = n;
    }, LOOSE_CAP);
    root.append(h("article", { class: `row${low ? " is-low" : ""}`, "data-denom": d.id }, kids));
  }
}

function buildBigRows() {
  const root = document.getElementById("bigRows");
  for (const d of BIG_BILLS) {
    const input = countInput(`Number of ${d.title}`, state.big[d.id]);
    input.dataset.bigInput = d.id;
    bigInputs[d.id] = input;
    const minus = stepButton(-1, `Remove one ${d.noun}`);
    const plus = stepButton(1, `Add one ${d.noun}`);
    wireCount(input, minus, plus, () => state.big[d.id], (n) => {
      state.big[d.id] = n;
    }, BIG_CAP, { plan: false });
    root.append(h("article", { class: "big-row", "data-big": d.id }, [
      h("div", { class: "big-top" }, [
        h("span", { class: "mark bill wide", "aria-hidden": "true", text: d.mark }),
        h("div", { class: "row-name" }, [
          h("div", { class: "name", text: d.title }),
        ]),
        h("div", { class: "line-value", "data-big-line": d.id, text: "$0.00" }),
      ]),
      h("div", { class: "stepper compact", "data-stepper": "big" }, [minus, input, plus]),
    ]));
  }
}

function countInput(label, value) {
  return h("input", {
    class: "qty",
    type: "text",
    inputmode: "numeric",
    pattern: "[0-9]*",
    enterkeyhint: "done",
    autocomplete: "off",
    autocapitalize: "none",
    autocorrect: "off",
    spellcheck: "false",
    "aria-label": label,
    value: String(value),
  });
}

function stepButton(delta, label) {
  return h("button", {
    type: "button",
    class: `nudge${delta < 0 ? " is-zero" : ""}`,
    "data-step": String(delta),
    "aria-label": label,
    text: delta < 0 ? "−" : "+",
  });
}

function wireCount(input, minus, plus, read, write, cap, opts = {}) {
  const apply = (next) => {
    write(Math.max(0, Math.min(cap, next)));
    input.value = String(read());
    refreshNumbers();
    if (opts.plan !== false && state.screen === "plan") renderPlan({ keepScroll: true });
  };
  const bump = (delta) => apply(read() + delta);
  for (const btn of [minus, plus]) {
    btn.addEventListener("pointerdown", (e) => e.preventDefault());
    btn.addEventListener("click", () => bump(Number(btn.dataset.step)));
  }
  input.addEventListener("input", () => {
    const cleaned = input.value.replace(/\D/g, "").slice(0, 3);
    if (cleaned !== input.value) input.value = cleaned;
    write(cleaned === "" ? 0 : Math.min(cap, parseInt(cleaned, 10)));
    refreshNumbers();
    if (opts.plan !== false && state.screen === "plan") renderPlan({ keepScroll: true });
  });
  input.addEventListener("blur", () => {
    input.value = String(read());
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") input.blur();
  });
  input.addEventListener("focus", () => keepAboveDock(input));
}

function refreshNumbers() {
  let loosePieces = 0;
  let rollPieces = 0;
  for (const d of DENOMS) {
    const qty = state.counts[d.id];
    const rolls = d.rollCents ? state.unopened[d.id] : 0;
    loosePieces += qty;
    rollPieces += rolls;
    const line = document.querySelector(`[data-line="${d.id}"]`);
    const cents = qty * d.cents + rolls * (d.rollCents || 0);
    line.textContent = formatMoney(cents);
    line.classList.toggle("on", cents > 0);
    const row = document.querySelector(`[data-denom="${d.id}"]`);
    const low = !!d.rollCents && isLowCoin(qty, rolls);
    row.classList.toggle("is-low", low);
    const badge = row.querySelector("[data-low-badge]");
    if (badge) badge.hidden = !low;
    markZero(looseInputs[d.id], qty);
    if (d.rollCents) markZero(rollInputs[d.id], rolls);
  }
  for (const d of BIG_BILLS) {
    const line = document.querySelector(`[data-big-line="${d.id}"]`);
    const cents = state.big[d.id] * d.cents;
    line.textContent = formatMoney(cents);
    line.classList.toggle("on", cents > 0);
    markZero(bigInputs[d.id], state.big[d.id]);
  }
  const till = tillCents(state.counts, state.unopened);
  dockTotal.textContent = formatMoney(till);
  const gap = TARGET_CENTS - till;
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
  if (state.screen === "plan" && lastPlan && lastPlan.ok) {
    dockSub.textContent = `Drop ${formatMoney(lastPlan.dropCents)} · Loan ${formatMoney(lastPlan.loanCents)}`;
  } else if (loosePieces || rollPieces) {
    const rollBit = rollPieces ? ` · ${rollPieces} unopened` : "";
    dockSub.textContent = `${loosePieces} loose ${loosePieces === 1 ? "piece" : "pieces"}${rollBit}`;
  } else {
    dockSub.textContent = "Count bills and coins";
  }
  updateBigTotals();
  persist();
}

function markZero(input, qty) {
  input.parentElement.querySelector('[data-step="-1"]').classList.toggle("is-zero", qty === 0);
}

function applyScreen(opts = {}) {
  if (opts.name) state.screen = opts.name === "plan" ? "plan" : "count";
  const plan = state.screen === "plan";
  screenCount.hidden = plan;
  screenPlan.hidden = !plan;
  lede.hidden = plan;
  document.documentElement.dataset.screen = state.screen;
  dockBtn.textContent = plan ? "Back" : "See plan";
  if (plan) renderPlan({ keepScroll: false });
  else refreshNumbers();
  if (opts.scroll !== false) window.scrollTo(0, 0);
  persist();
  measureDock();
}

function renderPlan(opts = {}) {
  const y = opts.keepScroll ? window.scrollY : 0;
  lastPlan = planCashout({
    counts: state.counts,
    unopened: state.unopened,
    loanRolls: state.locks,
  });
  planBody.replaceChildren();
  if (!lastPlan.ok) planBody.append(problemBanner(lastPlan));
  planBody.append(dropStep(lastPlan));
  planBody.append(loanStep(lastPlan));
  planBody.append(checkStep(lastPlan));
  updateBigTotals();
  refreshNumbers();
  if (opts.keepScroll) window.scrollTo(0, y);
  else if (opts.keepScroll === false) window.scrollTo(0, 0);
  measureDock();
}

function problemBanner() {
  return h("section", { class: "banner" }, [
    h("h2", { text: "Can't hit $200.00" }),
    h("p", { text: "These loan rolls need a drop the till can't make. Lower a roll, or go back and change the count." }),
  ]);
}

function stepCard(num, title, lead, kind, kids) {
  return h("section", { class: `step step-card ${kind}`, id: kind === "drop" ? "stepDrop" : kind === "loan" ? "stepLoan" : "stepCheck" }, [
    h("div", { class: "step-head" }, [
      h("span", { class: "step-num", text: String(num) }),
      h("div", {}, [
        h("h2", { text: title }),
        h("p", { class: "step-lead", text: lead }),
      ]),
    ]),
    ...kids,
  ]);
}

function dropStep(plan) {
  if (!plan.ok) {
    return stepCard(1, "Drop from till", "Nothing to pull until the loan fits.", "drop", [
      h("p", { class: "slip-empty", text: "$0.00 — nothing to drop" }),
    ]);
  }
  if (!plan.drop.length) {
    return stepCard(1, "Drop from till", "The drawer already has the pieces to keep.", "drop", [
      h("p", { class: "slip-empty", text: "$0.00 — nothing to drop" }),
    ]);
  }
  return stepCard(1, "Drop from till", "Pull these out. Leave everything else in the drawer.", "drop", [
    ...plan.drop.map(dropRow),
    h("div", { class: "slip-total" }, [
      h("span", { text: "Drop" }),
      h("span", { text: formatMoney(plan.dropCents) }),
    ]),
  ]);
}

function dropRow(it) {
  const d = DENOMS.find((x) => x.id === it.id);
  const label = it.kind === "roll"
    ? `${it.qty} × unopened ${d.name} ${it.qty === 1 ? "roll" : "rolls"}`
    : `${it.qty} × ${it.qty === 1 ? d.noun : d.plural}`;
  const sub = it.kind === "roll" ? `${d.rollCoins} coins · ${formatMoney(d.rollCents)} each` : null;
  return h("div", { class: "slip-row" }, [
    h("div", {}, [
      h("span", { class: "slip-label", text: label }),
      sub ? h("span", { class: "slip-sub", text: sub }) : null,
    ]),
    h("span", { class: "slip-amt", text: formatMoney(it.cents) }),
  ]);
}

function loanStep(plan) {
  if (plan.status !== "short") {
    const text = plan.status === "over"
      ? "No loan. The till is over $200, so Farm Boy doesn't allow one."
      : "No loan needed.";
    return stepCard(2, "Loan sheet", "Only $5 bills and coin rolls can be ordered.", "loan", [
      h("p", { class: "slip-empty", text }),
    ]);
  }
  const chips = plan.loanRolls.map((row) => loanChip(row));
  const kids = [
    h("div", { class: "loan-list" }, chips),
  ];
  if (plan.ok && plan.loanBills.qty > 0) {
    kids.push(h("div", { class: "slip-row" }, [
      h("span", { class: "slip-label", text: `${plan.loanBills.qty} × ${plan.loanBills.qty === 1 ? "$5 bill" : "$5 bills"}` }),
      h("span", { class: "slip-amt", text: formatMoney(plan.loanBills.cents) }),
    ]));
  }
  if (plan.ok) {
    kids.push(h("div", { class: "slip-total" }, [
      h("span", { text: "Loan" }),
      h("span", { text: formatMoney(plan.loanCents) }),
    ]));
  }
  return stepCard(
    2,
    "Loan sheet",
    "Low coins get one roll when the drop stays small. Tap + or − to change any roll.",
    "loan",
    kids
  );
}

function loanChip(row) {
  const d = DENOMS.find((x) => x.id === row.id);
  const on = row.qty > 0;
  const minus = stepButton(-1, `One fewer ${d.name} roll`);
  const plus = stepButton(1, `One more ${d.name} roll`);
  minus.classList.toggle("is-zero", row.qty === 0);
  plus.classList.toggle("is-zero", row.qty >= LOAN_CAP);
  const change = (delta) => {
    const next = Math.max(0, Math.min(LOAN_CAP, row.qty + delta));
    if (next === row.qty) return;
    state.locks[row.id] = next;
    renderPlan({ keepScroll: true });
  };
  for (const btn of [minus, plus]) {
    btn.addEventListener("pointerdown", (e) => e.preventDefault());
    btn.addEventListener("click", () => change(Number(btn.dataset.step)));
  }
  const note = row.locked
    ? h("button", {
      type: "button",
      class: "link-btn",
      "data-auto": row.id,
      text: "Use auto",
      onclick: () => {
        delete state.locks[row.id];
        renderPlan({ keepScroll: true });
      },
    })
    : h("p", { class: "chip-note" }, [
      on ? h("strong", { text: "Auto" }) : (row.low ? "Low, left off so the drop stays small" : "Not added"),
    ]);
  return h("article", {
    class: `chip${on ? " is-on" : ""}${row.low ? " is-low" : ""}`,
    "data-loan": row.id,
  }, [
    h("div", { class: "chip-top" }, [
      h("span", { class: `mark ${d.markClass}`, "aria-hidden": "true", text: d.mark }),
      h("div", { class: "chip-name" }, [
        h("div", { class: "name-line" }, [
          h("span", { class: "name", text: `${d.name} roll` }),
          row.low ? h("span", { class: "badge", text: "Low" }) : null,
        ]),
        h("div", { class: "hint", text: `${d.rollCoins} coins · ${formatMoney(d.rollCents)}` }),
      ]),
      h("div", { class: `line-value${on ? " on" : ""}`, text: formatMoney(row.cents) }),
    ]),
    h("div", { class: "stepper compact" }, [
      minus,
      h("div", { class: "loan-qty", text: String(row.qty) }),
      plus,
    ]),
    note,
  ]);
}

function checkStep(plan) {
  if (!plan.ok) {
    return stepCard(3, "Final float", "Fix the loan rolls, then this lands on $200.00.", "check", [
      h("p", { class: "slip-empty", text: "Not balanced yet." }),
    ]);
  }
  return stepCard(3, "Final float", "Drawer, minus the drop, plus the loan.", "check", [
    h("p", { id: "checkLine", class: "check", text: equationText(plan) }),
  ]);
}

function updateBigTotals() {
  const big = bigBillCents(state.big);
  const floatDrop = lastPlan && lastPlan.ok ? lastPlan.dropCents : 0;
  document.getElementById("bigSummaryAmt").textContent = big > 0 ? formatMoney(big) : "";
  document.getElementById("floatDrop").textContent = lastPlan && lastPlan.ok ? formatMoney(floatDrop) : "—";
  document.getElementById("bigDrop").textContent = formatMoney(big);
  document.getElementById("grandDrop").textContent = formatMoney(floatDrop + big);
}

function clearAll() {
  for (const d of DENOMS) state.counts[d.id] = 0;
  for (const d of COINS) state.unopened[d.id] = 0;
  for (const d of BIG_BILLS) state.big[d.id] = 0;
  state.locks = {};
  state.screen = "count";
  state.bigOpen = false;
  bigBills.open = false;
  for (const d of DENOMS) looseInputs[d.id].value = "0";
  for (const d of COINS) rollInputs[d.id].value = "0";
  for (const d of BIG_BILLS) bigInputs[d.id].value = "0";
  lastPlan = null;
  closeSheet();
  applyScreen({ name: "count" });
  refreshNumbers();
}

function openSheet() {
  confirmSheet.hidden = false;
  document.documentElement.classList.add("sheet-open");
}

function closeSheet() {
  confirmSheet.hidden = true;
  document.documentElement.classList.remove("sheet-open");
}

function keepAboveDock(el) {
  const nudge = () => {
    const dockRect = dock.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    if (rect.bottom > dockRect.top - 12) {
      window.scrollBy(0, rect.bottom - (dockRect.top - 12));
    } else if (rect.top < 8) {
      window.scrollBy(0, rect.top - 8);
    }
  };
  requestAnimationFrame(nudge);
  setTimeout(nudge, 80);
}

function pinDock() {
  const vv = window.visualViewport;
  if (!vv) return;
  const offset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
  const next = offset ? `${offset}px` : "0px";
  if (dock.style.bottom !== next) dock.style.bottom = next;
}

function measureDock() {
  const height = dock.offsetHeight;
  if (height > 0) document.documentElement.style.setProperty("--dock-h", `${height}px`);
}

function clamp(n, max) {
  n = Number.isFinite(Number(n)) ? Math.floor(Number(n)) : 0;
  if (n < 0) return 0;
  if (n > max) return max;
  return n;
}
