/* Progress in localStorage. No account, no server. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.INFOStore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  /* Version stays 1 so a browser that already has progress keeps it.
     New question ids are added. Removed ids are simply unused. */
  const KEY = "info15514-test2-v1";

  function blank() {
    return {
      version: 1,
      questions: {},
      mistakes: [],
      attempts: [],
      mocks: [],
      drills: [],
      plan: { tue: false, wed: false, thu: false },
      checklist: {},
      srs: {},
      daily: { day: "", done: 0 }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const data = JSON.parse(raw);
      const base = blank();
      Object.keys(base).forEach(function (k) {
        if (data[k] == null) data[k] = base[k];
      });
      data.version = 1;
      return data;
    } catch (e) {
      return blank();
    }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
    return data;
  }

  function recordQuestion(data, prepared, response, result) {
    const id = prepared.id;
    const row = data.questions[id] || { seen: 0, earnedHalves: 0, maxHalves: 0, wrongs: 0, lastWrong: false };
    row.seen += 1;
    row.earnedHalves += Math.round(result.earned * 2);
    row.maxHalves += Math.round(result.max * 2);
    const miss = result.earned < result.max;
    row.lastWrong = miss;
    if (miss) row.wrongs += 1;
    data.questions[id] = row;
    data.mistakes = data.mistakes.filter(function (m) { return m.id !== id; });
    if (miss) {
      data.mistakes.unshift({
        id: id,
        week: prepared.week,
        topic: prepared.topic,
        type: prepared.type,
        prompt: prepared.prompt,
        at: Date.now()
      });
      data.mistakes = data.mistakes.slice(0, 200);
    }
  }

  function recordAttempt(data, summary) {
    data.attempts.unshift(summary);
    data.attempts = data.attempts.slice(0, 60);
  }

  function recordMock(data, summary) {
    data.mocks.unshift(summary);
    data.mocks = data.mocks.slice(0, 40);
  }

  function weekAccuracy(data, questions, weekId) {
    let earned = 0;
    let max = 0;
    let seen = 0;
    questions.forEach(function (q) {
      if (q.week !== weekId) return;
      const row = data.questions[q.id];
      if (!row || !row.seen) return;
      seen += row.seen;
      earned += row.earnedHalves;
      max += row.maxHalves;
    });
    return { seen: seen, earned: earned / 2, max: max / 2, acc: max ? earned / max : null };
  }

  function topicAccuracy(data, questions, topicId) {
    let earned = 0;
    let max = 0;
    let seenQs = 0;
    questions.forEach(function (q) {
      if (q.topic !== topicId) return;
      const row = data.questions[q.id];
      if (!row || !row.seen) return;
      seenQs += 1;
      earned += row.earnedHalves;
      max += row.maxHalves;
    });
    return { seenQs: seenQs, acc: max ? earned / max : null, earned: earned / 2, max: max / 2 };
  }

  function exportJson(data) {
    return JSON.stringify(data, null, 2);
  }

  function reset() {
    localStorage.removeItem(KEY);
    return blank();
  }

  return {
    KEY: KEY,
    blank: blank,
    load: load,
    save: save,
    recordQuestion: recordQuestion,
    recordAttempt: recordAttempt,
    recordMock: recordMock,
    weekAccuracy: weekAccuracy,
    topicAccuracy: topicAccuracy,
    exportJson: exportJson,
    reset: reset
  };
});
