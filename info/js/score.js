/* Scoring for INFO15514 Test 2 practice.
   MCQ: 1 mark. Ordering and matching: 2 marks, 0.5 per correct position or pair. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.INFOScore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function roundHalf(n) {
    return Math.round(n * 2) / 2;
  }

  function scoreQuestion(q, response) {
    if (!q) return { earned: 0, max: 0, parts: [] };
    if (q.type === "mcq") {
      const ok = response != null && response === q.answer;
      return { earned: ok ? 1 : 0, max: 1, parts: [ok] };
    }
    if (q.type === "order") {
      const correct = q.correct || q.items;
      const resp = Array.isArray(response) ? response : [];
      const parts = correct.map(function (item, i) { return resp[i] === item; });
      return { earned: roundHalf(parts.filter(Boolean).length * 0.5), max: 2, parts: parts };
    }
    if (q.type === "match") {
      const resp = response && typeof response === "object" ? response : {};
      const pairs = q.pairs || Object.keys(q.correct || {}).map(function (k) { return [k, q.correct[k]]; });
      const parts = pairs.map(function (pair) { return resp[pair[0]] === pair[1]; });
      return { earned: roundHalf(parts.filter(Boolean).length * 0.5), max: 2, parts: parts };
    }
    return { earned: 0, max: 0, parts: [] };
  }

  function addMarks(list) {
    const halves = list.reduce(function (sum, n) { return sum + Math.round(n * 2); }, 0);
    return halves / 2;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(str) {
    let h = 2166136261;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  /* One valid type mix. Week totals 13/13/14/16/12/12.
     Types 50 MCQ, 15 ordering, 15 matching. Marks 110. */
  const BASE_QUOTA = {
    w8: { mcq: 8, order: 2, match: 3 },
    w9: { mcq: 8, order: 3, match: 2 },
    w10: { mcq: 9, order: 2, match: 3 },
    w11: { mcq: 10, order: 3, match: 3 },
    w12: { mcq: 8, order: 2, match: 2 },
    w13: { mcq: 7, order: 3, match: 2 }
  };

  const WEEK_IDS = ["w8", "w9", "w10", "w11", "w12", "w13"];

  function cloneQuota(q) {
    const out = {};
    WEEK_IDS.forEach(function (w) {
      out[w] = { mcq: q[w].mcq, order: q[w].order, match: q[w].match };
    });
    return out;
  }

  function poolSizes(questions) {
    const pools = {};
    WEEK_IDS.forEach(function (w) {
      pools[w] = { mcq: 0, order: 0, match: 0 };
    });
    questions.forEach(function (q) {
      if (pools[q.week] && pools[q.week][q.type] != null) pools[q.week][q.type] += 1;
    });
    return pools;
  }

  function varyQuota(rnd, pools) {
    const q = cloneQuota(BASE_QUOTA);
    for (let n = 0; n < 24; n++) {
      const a = WEEK_IDS[Math.floor(rnd() * WEEK_IDS.length)];
      const b = WEEK_IDS[Math.floor(rnd() * WEEK_IDS.length)];
      if (a === b) continue;
      /* Move one ordering question A → B and one matching question B → A. */
      if (q[a].order <= 1 || q[b].match <= 1) continue;
      if (q[b].order + 1 > pools[b].order) continue;
      if (q[a].match + 1 > pools[a].match) continue;
      if (q[a].mcq + q[a].order - 1 + q[a].match + 1 !== q[a].mcq + q[a].order + q[a].match) continue;
      q[a].order -= 1;
      q[b].order += 1;
      q[b].match -= 1;
      q[a].match += 1;
    }
    return q;
  }

  function drawMock(questions, seed) {
    const rnd = mulberry32(typeof seed === "number" ? seed : hashSeed(seed || "info"));
    const pools = poolSizes(questions);
    WEEK_IDS.forEach(function (w) {
      ["mcq", "order", "match"].forEach(function (t) {
        if (pools[w][t] < BASE_QUOTA[w][t]) {
          throw new Error("Question pool too small for " + w + " " + t + " (" + pools[w][t] + " < " + BASE_QUOTA[w][t] + ")");
        }
      });
    });
    const quota = varyQuota(rnd, pools);
    const by = {};
    questions.forEach(function (q) {
      const k = q.week + ":" + q.type;
      (by[k] = by[k] || []).push(q);
    });
    function tier(q) {
      return q.priority === "low" ? "low" : (q.priority === "medium" ? "medium" : "high");
    }
    function takePreferred(bag, need) {
      const high = shuffle(bag.filter(function (q) { return tier(q) === "high"; }), rnd);
      const medium = shuffle(bag.filter(function (q) { return tier(q) === "medium"; }), rnd);
      const low = shuffle(bag.filter(function (q) { return tier(q) === "low"; }), rnd);
      return high.concat(medium, low).slice(0, need);
    }
    const picked = [];
    WEEK_IDS.forEach(function (w) {
      ["mcq", "order", "match"].forEach(function (t) {
        const need = quota[w][t];
        const bag = by[w + ":" + t] || [];
        if (bag.length < need) throw new Error("Draw failed for " + w + " " + t);
        takePreferred(bag, need).forEach(function (q) { picked.push(q); });
      });
    });
    return { questions: orderByPriority(picked, rnd), quota: quota, seed: seed };
  }

  function orderByPriority(list, rnd) {
    const random = rnd || mulberry32(hashSeed(String(Date.now())));
    const tiers = { high: [], medium: [], low: [] };
    list.forEach(function (q) {
      const key = q.priority === "low" ? "low" : (q.priority === "medium" ? "medium" : "high");
      tiers[key].push(q);
    });
    return shuffle(tiers.high, random).concat(shuffle(tiers.medium, random), shuffle(tiers.low, random));
  }

  function prepareQuestion(q, rnd) {
    if (q.type === "mcq") {
      const options = shuffle(q.options, rnd);
      return {
        id: q.id, week: q.week, topic: q.topic, subtopic: q.subtopic || q.topic, priority: q.priority || "high", type: "mcq", scenario: !!q.scenario, pair: q.pair || "",
        prompt: q.prompt, situation: q.situation || "", options: options, answer: q.answer,
        rule: q.rule, why: q.why, source: q.source, example: q.example || "", diagram: q.diagram || ""
      };
    }
    if (q.type === "order") {
      let items = shuffle(q.items, rnd);
      if (items.join("\n") === q.items.join("\n")) {
        items = items.slice();
        const tmp = items[0];
        items[0] = items[1];
        items[1] = tmp;
      }
      return {
        id: q.id, week: q.week, topic: q.topic, subtopic: q.subtopic || q.topic, priority: q.priority || "high", type: "order", scenario: !!q.scenario, pair: q.pair || "",
        prompt: q.prompt, situation: q.situation || "", items: items.slice(), correct: q.items.slice(),
        rule: q.rule, why: q.why, source: q.source, example: q.example || "", diagram: q.diagram || ""
      };
    }
    const rights = shuffle(q.pairs.map(function (p) { return p[1]; }), rnd);
    return {
      id: q.id, week: q.week, topic: q.topic, subtopic: q.subtopic || q.topic, priority: q.priority || "high", type: "match", scenario: !!q.scenario, pair: q.pair || "",
      prompt: q.prompt, situation: q.situation || "",
      lefts: q.pairs.map(function (p) { return p[0]; }),
      rights: rights,
      correct: Object.fromEntries(q.pairs),
      rule: q.rule, why: q.why, source: q.source, example: q.example || "", diagram: q.diagram || ""
    };
  }

  function marksFor(type) {
    return type === "mcq" ? 1 : 2;
  }

  function examStart() {
    const timeZone = "America/Toronto";
    const dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    function asUTC(ms) {
      const map = {};
      dtf.formatToParts(new Date(ms)).forEach(function (p) { map[p.type] = p.value; });
      return Date.UTC(+map.year, +map.month - 1, +map.day, +map.hour, +map.minute, +map.second);
    }
    const desired = Date.UTC(2026, 11, 18, 8, 0, 0);
    let utc = desired;
    for (let i = 0; i < 4; i++) utc += desired - asUTC(utc);
    return new Date(utc);
  }

  return {
    examStart: examStart,
    scoreQuestion: scoreQuestion,
    addMarks: addMarks,
    roundHalf: roundHalf,
    mulberry32: mulberry32,
    hashSeed: hashSeed,
    shuffle: shuffle,
    drawMock: drawMock,
    orderByPriority: orderByPriority,
    prepareQuestion: prepareQuestion,
    marksFor: marksFor,
    BASE_QUOTA: BASE_QUOTA,
    WEEK_IDS: WEEK_IDS
  };
});
