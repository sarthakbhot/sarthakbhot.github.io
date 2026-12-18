/* INFO15514 Test 2 prep. Static, no trackers. */
(function () {
  const M = window.INFOMeta;
  const S = window.INFOScore;
  const Store = window.INFOStore;
  const Qs = window.INFO_QUESTIONS;
  const Cards = window.INFO_CARDS;
  const Sheets = window.INFO_SHEETS;
  const LIVE = "info15514-live";
  const main = document.getElementById("main");
  let timerId = 0;
  let live = loadLive();
  let cardQueue = [];
  let cardShowBack = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function marks(n) {
    const v = Math.round(n * 2) / 2;
    return (v % 1 === 0) ? String(v) : v.toFixed(1);
  }
  function pct(n) { return Math.round(n * 100) + "%"; }
  function clock(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }
  function route() {
    const parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
    return { name: parts[0] || "home", arg: parts[1] || "" };
  }
  function loadLive() {
    try { return JSON.parse(sessionStorage.getItem(LIVE) || "null"); } catch (e) { return null; }
  }
  function saveLive() {
    try {
      if (live) sessionStorage.setItem(LIVE, JSON.stringify(live));
      else sessionStorage.removeItem(LIVE);
    } catch (e) {}
  }
  function weekStat(data, weekId) {
    let distinct = 0, earned = 0, max = 0;
    Qs.forEach(function (q) {
      if (q.week !== weekId) return;
      const row = data.questions[q.id];
      if (!row || !row.seen) return;
      distinct += 1;
      earned += row.earnedHalves;
      max += row.maxHalves;
    });
    return { distinct: distinct, acc: max ? earned / max : null, earned: earned / 2, max: max / 2 };
  }
  function topicStat(data, topicId) {
    let distinct = 0, earned = 0, max = 0;
    Qs.forEach(function (q) {
      if (q.topic !== topicId) return;
      const row = data.questions[q.id];
      if (!row || !row.seen) return;
      distinct += 1;
      earned += row.earnedHalves;
      max += row.maxHalves;
    });
    return { distinct: distinct, acc: max ? earned / max : null };
  }
  function yields(data) {
    return M.TOPICS.map(function (t) {
      const w = M.week(t.week);
      const st = topicStat(data, t.id);
      const weakness = st.acc == null ? 0.72 : (1 - st.acc);
      return {
        id: t.id, name: t.name, week: t.week, num: w.num,
        weakness: weakness, acc: st.acc, distinct: st.distinct,
        yield: w.weight * t.share * weakness
      };
    }).sort(function (a, b) { return b.yield - a.yield; });
  }
  function weakness(data, q) {
    const row = data.questions[q.id];
    if (!row || !row.maxHalves) return 0.7;
    let score = 1 - (row.earnedHalves / row.maxHalves);
    if (row.lastWrong) score += 0.45;
    return Math.max(0.05, score);
  }

  function sampleWeighted(data, pool, count) {
    pool = pool.slice();
    const chosen = [];
    while (chosen.length < count && pool.length) {
      let total = 0;
      const weights = pool.map(function (q) {
        const topic = M.topic(q.topic);
        const week = M.week(q.week);
        const weight = (week ? week.weight : 0.15) * (topic ? topic.share : 0.25) * weakness(data, q);
        total += weight;
        return weight;
      });
      let roll = Math.random() * total;
      let index = 0;
      for (; index < pool.length; index++) {
        roll -= weights[index];
        if (roll <= 0) break;
      }
      if (index >= pool.length) index = pool.length - 1;
      chosen.push(pool.splice(index, 1)[0]);
    }
    return chosen;
  }

  function sampleTier(data, tier, count) {
    return sampleWeighted(data, Qs.filter(function (q) { return (q.priority || "high") === tier; }), count);
  }

  function scenarioMix(count) {
    return sampleWeighted(Store.load(), Qs.filter(function (q) { return q.scenario; }), count);
  }

  function adaptiveList() {
    const data = Store.load();
    return sampleTier(data, "high", 9).concat(sampleTier(data, "medium", 3));
  }

  function shuffle(list) {
    return S.shuffle(list, S.mulberry32(S.hashSeed(String(Date.now()) + Math.random())));
  }
  function byId(id) { return Qs.find(function (q) { return q.id === id; }); }

  function startSession(opts) {
    const seed = opts.seed || Date.now().toString(36);
    const rnd = S.mulberry32(S.hashSeed(seed));
    const ordered = S.orderByPriority(opts.questions, rnd);
    const items = ordered.map(function (q) { return S.prepareQuestion(q, rnd); });
    const responses = {};
    items.forEach(function (q) {
      if (q.type === "order") responses[q.id] = q.items.slice();
      if (q.type === "match") responses[q.id] = {};
    });
    live = {
      mode: opts.mode, tutor: !!opts.tutor, title: opts.title, week: opts.week || "",
      seed: seed, items: items, index: 0, responses: responses, revealed: {}, scored: {},
      flags: {}, done: false, detail: null, started: Date.now(),
      deadline: opts.minutes ? Date.now() + opts.minutes * 60000 : null,
      noBack: !!opts.noBack, seenCheck: {}
    };
    saveLive();
    if ((location.hash || "") === "#/run") paint();
    else location.hash = "#/run";
  }

  function current() { return live && live.items[live.index]; }

  function storedQuestion(q) {
    if (!q || !q.baseId) return q;
    const copy = {};
    Object.keys(q).forEach(function (k) { copy[k] = q[k]; });
    copy.id = q.baseId;
    return copy;
  }

  function scoreCurrentInto(data) {
    const q = current();
    if (!q || live.scored[q.id]) return null;
    const result = S.scoreQuestion(q, live.responses[q.id]);
    Store.recordQuestion(data, storedQuestion(q), live.responses[q.id], result);
    live.scored[q.id] = true;
    Store.save(data);
    return result;
  }

  function insertFollowUp(bankQ, gap) {
    const fresh = S.prepareQuestion(bankQ, S.mulberry32(S.hashSeed(String(Date.now()) + bankQ.id + live.items.length)));
    fresh.baseId = bankQ.id;
    fresh.id = bankQ.id + "~" + live.items.length;
    if (fresh.type === "order") live.responses[fresh.id] = fresh.items.slice();
    if (fresh.type === "match") live.responses[fresh.id] = {};
    const at = Math.min(live.items.length, live.index + gap);
    live.items.splice(at, 0, fresh);
  }

  function adaptAfter(q, result) {
    if (!live || (live.mode !== "adaptive" && live.mode !== "scenario-mix") || !result) return;
    const bank = byId(q.baseId || q.id);
    if (!bank) return;
    const used = {};
    live.items.forEach(function (item) { used[item.baseId || item.id] = true; });
    if (result.earned < result.max) {
      insertFollowUp(bank, 4);
      return;
    }
    const related = Qs.filter(function (item) {
      return item.topic === bank.topic && !used[item.id] && item.priority !== "low";
    });
    related.sort(function (a, b) {
      return (a.priority === "high" ? 0 : 1) - (b.priority === "high" ? 0 : 1);
    });
    if (related.length) insertFollowUp(related[0], 2);
  }

  function finishSession() {
    if (!live || live.done) return;
    const data = Store.load();
    const detail = live.items.map(function (q) {
      const result = S.scoreQuestion(q, live.responses[q.id]);
      if (!live.scored[q.id]) {
        Store.recordQuestion(data, storedQuestion(q), live.responses[q.id], result);
        live.scored[q.id] = true;
      }
      return { id: q.id, week: q.week, earned: result.earned, max: result.max };
    });
    const earned = S.addMarks(detail.map(function (d) { return d.earned; }));
    const max = S.addMarks(detail.map(function (d) { return d.max; }));
    const byWeek = {};
    M.WEEKS.forEach(function (w) { byWeek[w.id] = { earned: 0, max: 0 }; });
    detail.forEach(function (d) {
      byWeek[d.week].earned = S.addMarks([byWeek[d.week].earned, d.earned]);
      byWeek[d.week].max = S.addMarks([byWeek[d.week].max, d.max]);
    });
    const summary = {
      at: Date.now(), seed: live.seed, mode: live.mode, week: live.week,
      earned: earned, max: max, byWeek: byWeek,
      seconds: Math.round((Date.now() - live.started) / 1000),
      title: live.title
    };
    if (live.mode === "mock") Store.recordMock(data, summary);
    else Store.recordAttempt(data, summary);
    if (live.mode === "drill") {
      const day = new Date().toISOString().slice(0, 10);
      data.daily = { day: day, done: (data.daily && data.daily.day === day ? data.daily.done : 0) + 1 };
    }
    Store.save(data);
    live.done = true;
    live.detail = detail;
    live.summary = summary;
    saveLive();
    paint();
  }

  const SPELL = {
    SDLC: "S D L C", TCP: "T C P", UDP: "U D P", CPU: "C P U", GPU: "G P U", API: "A P I",
    CSV: "C S V", HTML: "H T M L", CSS: "C S S", SQL: "S Q L", RGBA: "R G B A", IDE: "I D E",
    OOP: "O O P", USB: "U S B", OS: "operating system", AI: "A I", PR: "pull request", CAD: "Canadian dollars"
  };
  const player = new Audio();
  player.preload = "none";
  let voiceRate = 1;
  try {
    const saved = Number(localStorage.getItem("info15514-voice-rate"));
    if (saved === 1 || saved === 1.25 || saved === 1.5) voiceRate = saved;
  } catch (e) {}
  player.playbackRate = voiceRate;

  function cleanSpeech(text) {
    let s = String(text || "");
    s = s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, "").replace(/[\u2014\u2013]/g, ", ");
    s = s.replace(/\u2026/g, ", ").replace(/\u2212/g, "-");
    s = s.replace(/<=/g, " at most ").replace(/>=/g, " at least ");
    s = s.replace(/→/g, ", then ").replace(/->/g, ", then ");
    s = s.replace(/&/g, " and ").replace(/true\/false/g, "true or false").replace(/and\/or/g, "and or");
    s = s.replace(/\bCAD\s+(\d+(?:\.\d+)?)/g, "$1 Canadian dollars");
    s = s.replace(/\b([A-Za-z]):\\+/g, "$1 drive ");
    s = s.replace(/\\/g, " ").replace(/%/g, " percent").replace(/~/g, " the home shortcut ");
    s = s.replace(/#/g, " number ").replace(/`/g, "").replace(/\//g, " slash ");
    s = s.replace(/(^|[^\w.])-(\d+(?:\.\d+)?)/g, "$1negative $2");
    s = s.replace(/--([A-Za-z0-9-]+)/g, "dash dash $1");
    s = s.replace(/(^|[^\w])-([A-Za-z])\b/g, "$1dash $2");
    s = s.replace(/\s*=\s*/g, " equals ").replace(/\s*\+\s*/g, " plus ");
    s = s.replace(/\(\)/g, "").replace(/([a-z])([A-Z])/g, "$1 $2");
    s = s.replace(/\b(SDLC|TCP|UDP|CPU|GPU|API|CSV|HTML|CSS|SQL|RGBA|IDE|OOP|USB|OS|AI|PR|CAD)\b/g, function (word) {
      return SPELL[word] || word;
    });
    return s.replace(/\s+/g, " ").trim();
  }

  function spokenAnswer(q) {
    if (q.type === "mcq") return cleanSpeech(q.answer || "");
    if (q.type === "order") {
      const items = q.correct || q.items || [];
      const leads = ["First", "Next", "Then", "Finally"];
      return items.map(function (item, i) {
        return (leads[i] || "Then") + ", " + cleanSpeech(item);
      }).join(". ");
    }
    if (q.type === "match") {
      if (q.pairs) return q.pairs.map(function (pair) { return cleanSpeech(pair[0]) + " goes with " + cleanSpeech(pair[1]); }).join(". ");
      const correct = q.correct || {};
      return Object.keys(correct).map(function (key) { return cleanSpeech(key) + " goes with " + cleanSpeech(correct[key]); }).join(". ");
    }
    return "";
  }

  function finishSentence(s) {
    if (!s) return "";
    return /[.!?]$/.test(s) ? s : s + ".";
  }

  function tutorScript(q) {
    const parts = [];
    const answer = spokenAnswer(q);
    const why = cleanSpeech(q.why || "");
    const rule = cleanSpeech(q.rule || "");
    const example = cleanSpeech(q.example || "");
    if (answer) parts.push("The right answer is " + answer + ".");
    if (why) parts.push(finishSentence(why));
    if (rule) parts.push("The rule is " + finishSentence(rule));
    if (example) {
      parts.push(example.toLowerCase().indexOf("for example") === 0 ? finishSentence(example) : finishSentence("For example, " + example));
    }
    return parts.join(" ");
  }

  function walkScript(name, steps) {
    let body = steps.map(cleanSpeech).join(" ");
    body = finishSentence(body);
    return "Let me walk through " + cleanSpeech(name) + ". " + body;
  }

  let voiceKind = "";
  let voiceToken = 0;
  let speechOn = false;
  let speechPaused = false;
  let scrubbing = false;
  let voiceAnchor = "";

  function voiceControls(audioId, text) {
    const speeds = [1, 1.25, 1.5].map(function (rate) {
      return '<button type="button" class="tiny speed' + (rate === voiceRate ? " on" : "") + '" data-action="rate" data-rate="' + rate + '">' + rate + "x</button>";
    }).join("");
    return '<div class="voice no-print" data-voice="' + esc(audioId) + '">' +
      '<button class="btn" type="button" data-action="speak" data-audio="' + esc(audioId) + '" data-text="' + esc(text) + '">Hear the explanation</button>' +
      '<button class="btn voice-toggle" type="button" data-action="voice-pause" data-audio="' + esc(audioId) + '" disabled>Pause</button>' +
      '<button class="btn ghost voice-stop" type="button" data-action="voice-stop" data-audio="' + esc(audioId) + '" disabled>Stop</button>' +
      '<span class="speeds">' + speeds + "</span>" +
      '<input class="scrub" type="range" min="0" max="1000" value="0" step="1" data-action="scrub" data-audio="' + esc(audioId) + '" aria-label="Move through this explanation" disabled>' +
      "</div>";
  }

  function clipState(id) {
    if (!id || player.dataset.id !== id || !voiceKind) return "idle";
    if (voiceKind === "mp3") {
      if (!player.paused && !player.ended) return "play";
      if (player.currentTime > 0 && player.currentTime < (player.duration || Infinity)) return "pause";
      return "idle";
    }
    if (voiceKind === "speech" && speechOn) return speechPaused ? "pause" : "play";
    return "idle";
  }

  function syncVoiceButtons() {
    document.querySelectorAll(".voice").forEach(function (box) {
      const id = box.getAttribute("data-voice");
      const state = clipState(id);
      const toggle = box.querySelector("[data-action='voice-pause']");
      const stop = box.querySelector("[data-action='voice-stop']");
      const bar = box.querySelector(".scrub");
      if (toggle) {
        toggle.disabled = state === "idle";
        toggle.textContent = state === "pause" ? "Resume" : "Pause";
        toggle.classList.toggle("on", state !== "idle");
        toggle.setAttribute("aria-pressed", state === "play" ? "true" : "false");
      }
      if (stop) stop.disabled = state === "idle";
      if (bar) bar.disabled = !(state !== "idle" && voiceKind === "mp3" && player.dataset.id === id);
    });
    document.querySelectorAll("[data-action='rate']").forEach(function (btn) {
      btn.classList.toggle("on", Number(btn.getAttribute("data-rate")) === voiceRate);
    });
  }

  function stopVoice() {
    voiceToken += 1;
    voiceKind = "";
    speechOn = false;
    speechPaused = false;
    scrubbing = false;
    try { player.pause(); } catch (e) {}
    try { player.currentTime = 0; } catch (e2) {}
    player.removeAttribute("src");
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    document.querySelectorAll(".scrub").forEach(function (bar) { bar.value = "0"; bar.disabled = true; });
    syncVoiceButtons();
  }

  function togglePause() {
    const state = clipState(player.dataset.id);
    if (state === "play") {
      if (voiceKind === "mp3") {
        player.pause();
        syncVoiceButtons();
      }
      else if (window.speechSynthesis) {
        window.speechSynthesis.pause();
        speechPaused = true;
        syncVoiceButtons();
      }
      return;
    }
    if (state === "pause") {
      if (voiceKind === "mp3") {
        player.playbackRate = voiceRate;
        player.play().catch(function () {});
      } else if (window.speechSynthesis) {
        window.speechSynthesis.resume();
        speechPaused = false;
        syncVoiceButtons();
      }
    }
  }

  function naturalVoice() {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    const en = voices.filter(function (v) { return /en(-|_)US/i.test(v.lang) || /^en/i.test(v.lang); });
    const prefs = [/Natural/i, /Neural/i, /Google US English/i, /Samantha/i, /Ava/i, /Andrew/i];
    let voice = null;
    prefs.some(function (re) {
      voice = en.filter(function (v) { return re.test(v.name); })[0];
      return !!voice;
    });
    return voice || en[0] || null;
  }

  function startSpeech(id, text, token) {
    if (!window.speechSynthesis || !text) {
      if (token === voiceToken) { voiceKind = ""; syncVoiceButtons(); }
      return;
    }
    try { player.pause(); player.removeAttribute("src"); } catch (e) {}
    window.speechSynthesis.cancel();
    voiceKind = "speech";
    speechOn = true;
    speechPaused = false;
    player.dataset.id = id;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = Math.min(1.5, voiceRate);
    try {
      const picked = naturalVoice();
      if (picked) utter.voice = picked;
    } catch (e) {}
    utter.onboundary = function (ev) {
      if (token !== voiceToken || scrubbing || !text.length) return;
      const bar = document.querySelector('.scrub[data-audio="' + id + '"]');
      if (bar) bar.value = String(Math.round(Math.min(1, (ev.charIndex || 0) / text.length) * 1000));
    };
    const done = function () {
      if (token !== voiceToken) return;
      speechOn = false;
      speechPaused = false;
      voiceKind = "";
      syncVoiceButtons();
    };
    utter.onend = done;
    utter.onerror = done;
    try {
      window.speechSynthesis.speak(utter);
    } catch (e) {
      done();
      return;
    }
    syncVoiceButtons();
  }

  function playVoice(id, text) {
    stopVoice();
    const token = voiceToken;
    voiceKind = "mp3";
    player.dataset.id = id;
    player.dataset.fallback = text || "";
    player.src = "audio/" + encodeURIComponent(id) + ".mp3";
    player.playbackRate = voiceRate;
    let settled = false;
    const fail = function () {
      if (settled || token !== voiceToken) return;
      settled = true;
      player.removeEventListener("error", fail);
      startSpeech(id, text, token);
    };
    const ready = function () {
      if (settled || token !== voiceToken) return;
      settled = true;
      player.removeEventListener("error", fail);
      player.removeEventListener("loadeddata", ready);
      syncVoiceButtons();
    };
    player.addEventListener("error", fail);
    player.addEventListener("loadeddata", ready);
    player.play().catch(fail);
  }

  function releaseIfQuestionChanged() {
    const r = route();
    if (r.name !== "run" || !live || live.done || !current()) {
      if (voiceKind && r.name !== "scenarios") stopVoice();
      if (r.name !== "run") voiceAnchor = "";
      return;
    }
    const id = current().id;
    if (voiceAnchor && id !== voiceAnchor && voiceKind) stopVoice();
    voiceAnchor = id;
  }

  player.addEventListener("play", syncVoiceButtons);
  player.addEventListener("pause", syncVoiceButtons);
  player.addEventListener("timeupdate", function () {
    if (scrubbing || voiceKind !== "mp3" || !player.duration) return;
    const bar = document.querySelector('.scrub[data-audio="' + player.dataset.id + '"]');
    if (bar) bar.value = String(Math.round(player.currentTime / player.duration * 1000));
  });
  player.addEventListener("ended", function () {
    voiceKind = "";
    try { player.currentTime = 0; } catch (e) {}
    syncVoiceButtons();
  });

  function explain(q, result) {
    let html = '<div class="explain"><div class="rule"><b>Deciding rule. </b>' + esc(q.rule) + "</div>";
    html += "<p>" + esc(q.why) + "</p>";
    if (q.example) html += "<p><b>Worked example. </b>" + esc(q.example) + "</p>";
    html += '<p class="source">' + esc(q.source) + "</p>";
    if (q.diagram && window.INFODiagrams.has(q.diagram)) html += window.INFODiagrams.render(q.diagram);
    const spoken = tutorScript(q);
    html += voiceControls(q.baseId || q.id, spoken);
    if (result) html += "<p class=\"note\">This item: " + marks(result.earned) + " / " + marks(result.max) + ".</p>";
    html += "</div>";
    return html;
  }

  function questionBody(q) {
    const revealed = !!(live.revealed[q.id] || live.done);
    const result = revealed ? S.scoreQuestion(q, live.responses[q.id]) : null;
    let html = '<p class="note">' + esc(live.title) + " · " + esc(M.week(q.week).num) + (q.situation ? " · Scenario" : "") + " · " + esc(q.type === "mcq" ? "Multiple choice · 1 mark" : "Partial credit · 0.5 each, 2 marks") + "</p>";
    if (q.situation) html += '<div class="scenario-box"><p class="scenario-label">Scenario</p><p>' + esc(q.situation) + "</p></div>";
    html += '<h2 class="q-prompt">' + esc(q.prompt) + "</h2>";
    if (q.type === "mcq") {
      q.options.forEach(function (opt, i) {
        const chosen = live.responses[q.id] === opt;
        let cls = "opt";
        if (chosen) cls += " selected";
        if (revealed && opt === q.answer) cls += " good";
        else if (revealed && chosen && opt !== q.answer) cls += " bad";
        html += '<button class="' + cls + '" type="button" data-action="choose" data-value="' + esc(opt) + '"' + (revealed ? " disabled" : "") + '><span class="k">' + (i + 1) + '</span><span>' + esc(opt) + "</span></button>";
      });
    } else if (q.type === "order") {
      const order = live.responses[q.id] || q.items;
      html += "<p class=\"note\">Put these in order. The first item is step 1. Use the arrows. On a larger screen you can also drag a row.</p>";
      order.forEach(function (item, i) {
        const ok = revealed && result.parts[i];
        const cls = revealed ? (ok ? "row good" : "row bad") : "row";
        html += '<div class="' + cls + '" draggable="true" data-index="' + i + '"><span class="k">' + (i + 1) + '</span><p>' + esc(item) + '</p><span><button class="tiny" type="button" data-action="up" data-index="' + i + '" aria-label="Move up">↑</button> <button class="tiny" type="button" data-action="down" data-index="' + i + '" aria-label="Move down">↓</button></span></div>';
      });
      if (revealed) {
        html += "<p><b>Correct order</b></p><ol>";
        q.correct.forEach(function (item) { html += "<li>" + esc(item) + "</li>"; });
        html += "</ol>";
      }
    } else {
      const resp = live.responses[q.id] || {};
      q.lefts.forEach(function (left, i) {
        const ok = revealed && result.parts[i];
        const cls = revealed ? (ok ? "row good" : "row bad") : "row";
        html += '<div class="' + cls + '"><p>' + esc(left) + '</p><select class="pick" data-action="match" data-left="' + esc(left) + '"' + (revealed ? " disabled" : "") + '><option value="">Choose</option>';
        q.rights.forEach(function (right) {
          const sel = resp[left] === right ? " selected" : "";
          html += '<option value="' + esc(right) + '"' + sel + ">" + esc(right) + "</option>";
        });
        html += "</select></div>";
      });
      if (revealed) {
        html += "<p><b>Correct pairs</b></p><ul>";
        q.lefts.forEach(function (left) { html += "<li>" + esc(left) + " → " + esc(q.correct[left]) + "</li>"; });
        html += "</ul>";
      }
    }
    if (revealed && result.earned < result.max) html += explain(q, result);
    else if (revealed) html += '<div class="btn-row"><button class="btn ghost" type="button" data-action="why">Why this is right</button></div><div id="why" hidden>' + explain(q, result) + "</div>";
    return html;
  }

  function runner() {
    if (!live) return '<div class="card"><h1>Nothing in progress</h1><p><a class="btn" href="#/quiz">Start a quiz</a></p></div>';
    if (live.done) return resultsView();
    const q = current();
    const n = live.items.length;
    const at = live.index + 1;
    let head = '<div class="card no-print"><div class="btn-row" style="justify-content:space-between">';
    head += "<div><b>" + at + "</b> / " + n + "</div>";
    if (live.deadline) head += '<div class="timer" id="timer">' + clock(live.deadline - Date.now()) + "</div>";
    head += "</div>";
    if (live.mode === "mock") {
      const elapsed = Date.now() - live.started;
      const target = Math.min(n, Math.floor(elapsed / 75000) + 1);
      const behind = target - at;
      head += '<p class="pace" id="pace">Question ' + at + " · target about Q" + target + " · " + (behind > 0 ? behind + " behind the 75-second pace" : behind < 0 ? Math.abs(behind) + " ahead of the 75-second pace" : "on the 75-second pace") + ".</p>";
      if ((at === 20 || at === 40 || at === 60 || at === 80) && !live.seenCheck[at]) {
        live.seenCheck[at] = true;
        saveLive();
      }
      if (live.seenCheck[at] && (at === 20 || at === 40 || at === 60 || at === 80)) {
        const expect = (at * 75);
        const used = Math.round(elapsed / 1000);
        head += '<div class="checkpoint">Checkpoint Q' + at + ". A 75-second pace reaches here at " + clock(expect * 1000) + ". You are at " + clock(used * 1000) + ".</div>";
      }
      head += '<div class="nav-pills" aria-label="Questions">';
      live.items.forEach(function (item, i) {
        const answered = live.responses[item.id] != null && (item.type !== "match" || Object.keys(live.responses[item.id]).length);
        let cls = "";
        if (i === live.index) cls += " on";
        if (live.flags[item.id]) cls += " flagged";
        else if (answered) cls += " answered";
        const dis = live.noBack && i < live.index ? " disabled" : "";
        head += '<button type="button" class="' + cls + '" data-action="jump" data-index="' + i + '"' + dis + ">" + (i + 1) + "</button>";
      });
      head += "</div>";
      head += '<p class="note">Find the deciding rule and cross out choices that break it. ' + (live.noBack ? "No going back is on, so answer before you move on." : "Flag a question and return to it.") + " Do not leave one blank. Ordering and matching can still earn 0.5 per item.</p>";
    }
    head += "</div>";
    let controls = '<div class="btn-row no-print">';
    if (live.tutor && !live.revealed[q.id]) controls += '<button class="btn" type="button" data-action="check">Check</button>';
    if (!live.tutor || live.revealed[q.id]) {
      if (at < n) controls += '<button class="btn" type="button" data-action="next">Next</button>';
      else controls += '<button class="btn" type="button" data-action="finish">' + (live.mode === "mock" ? "Submit mock" : "See results") + "</button>";
    }
    if (live.mode === "mock") controls += '<button class="btn ghost" type="button" data-action="flag">' + (live.flags[q.id] ? "Unflag" : "Flag") + "</button>";
    controls += "</div>";
    controls += '<p class="note">Keys: 1–4 choose a multiple-choice answer, Enter checks or moves on, F flags in a mock.</p>';
    return head + '<article class="q-card">' + questionBody(q) + controls + "</article>";
  }

  function resultsView() {
    const sum = live.summary;
    const p = sum.max ? sum.earned / sum.max : 0;
    let html = '<div class="card"><p class="eyebrow">Results</p><h1>' + marks(sum.earned) + " / " + marks(sum.max) + "</h1>";
    html += "<p>" + pct(p) + ". " + esc(sum.title) + ".</p>";
    if (live.mode === "mock") {
      html += "<p>Pass line about 40 / 110 (36%). Comfort target 66 / 110 (60%).</p>";
      html += '<p class="' + (p >= 0.6 ? "good-line" : p >= 0.36 ? "warn-line" : "bad-line") + '">' + (p >= 0.6 ? "At or above the comfort line." : p >= 0.36 ? "Above the pass line, short of the comfort target." : "Under the 36% pass line.") + "</p>";
      html += "<h2>By week</h2><table><tr><th>Week</th><th>Score</th></tr>";
      M.WEEKS.forEach(function (w) {
        const row = sum.byWeek[w.id];
        if (!row || !row.max) return;
        html += "<tr><td>" + esc(w.num) + " " + esc(w.name) + "</td><td>" + marks(row.earned) + " / " + marks(row.max) + "</td></tr>";
      });
      html += "</table>";
    }
    const missed = live.detail.filter(function (d) { return d.earned < d.max; }).map(function (d) { return d.id; });
    html += '<div class="btn-row">';
    if (missed.length) html += '<button class="btn" type="button" data-action="retry-missed">Retry missed only</button>';
    html += '<a class="btn ghost" href="#/progress">Progress</a><a class="btn ghost" href="#/">Home</a></div></div>';
    live.items.forEach(function (q) {
      const d = live.detail.find(function (x) { return x.id === q.id; });
      const open = d.earned < d.max;
      html += '<article class="q-card"><p class="note">' + esc(M.week(q.week).num) + " · " + marks(d.earned) + " / " + marks(d.max) + "</p>";
      html += "<h3>" + esc(q.prompt) + "</h3>";
      if (open) html += explain(q, { earned: d.earned, max: d.max });
      else html += '<button class="btn ghost" type="button" data-action="toggle-why" data-id="' + esc(q.id) + '">Why this is right</button><div id="why-' + esc(q.id) + '" hidden>' + explain(q, { earned: d.earned, max: d.max }) + "</div>";
      html += "</article>";
    });
    return html;
  }

  function home() {
    const data = Store.load();
    const exam = S.examStart().getTime();
    const left = exam - Date.now();
    let html = '<p class="eyebrow">Sheridan College · INFO15514 · Dr. El Sayed Mahmoud</p>';
    html += "<h1>INFO Test 2 Prep</h1>";
    html += '<p class="lede">Friday 18 December 2026, 8:00–10:00 AM Toronto time, in Respondus LockDown Browser. Weeks 8 to 13 only. Cloud computing is not on Test 2, and it is not in this site.</p>';
    if (left > 0) {
      const days = Math.floor(left / 86400000);
      const hours = Math.floor((left % 86400000) / 3600000);
      const mins = Math.floor((left % 3600000) / 60000);
      const secs = Math.floor((left % 60000) / 1000);
      html += '<div class="count" id="count"><div><b id="cd-d">' + days + '</b><span>days</span></div><div><b id="cd-h">' + hours + '</b><span>hours</span></div><div><b id="cd-m">' + mins + '</b><span>min</span></div><div><b id="cd-s">' + secs + '</b><span>sec</span></div></div>';
    } else html += '<p class="warn-line">Test 2 starts at 8:00 AM Toronto time on Friday 18 December.</p>';
    html += '<div class="grid cards-3">';
    [["80", "questions"], ["110", "marks"], ["100", "minutes"], ["75 s", "per question"]].forEach(function (x) {
      html += '<div class="card stat"><b>' + x[0] + "</b><span>" + x[1] + "</span></div>";
    });
    html += "</div>";
    html += '<div class="home-split" style="margin-top:16px">';
    html += "<section>" + passPlan(data) + weekCards(data) + "</section>";
    html += "<aside>" + side(data) + "</aside></div>";
    if (live && !live.done) html += '<p class="card">A session is still open. <a href="#/run">Resume</a></p>';
    return html;
  }

  function passPlan(data) {
    const ranked = yields(data);
    const chunks = [ranked.slice(0, 3), ranked.slice(3, 6), ranked.slice(6, 9)];
    let html = '<div class="card"><h2>Pass plan</h2><p class="note">Highest yield is the topic’s share of the exam times how weak it is in your saved answers. A topic you have not tried yet is treated as unfinished, not as mastered.</p>';
    html += "<ol>";
    ranked.slice(0, 5).forEach(function (t) {
      const label = t.acc == null ? "not tried yet" : pct(t.acc) + " on " + t.distinct + " questions";
      html += "<li><b>" + esc(t.num) + " · " + esc(t.name) + "</b> — " + esc(label) + "</li>";
    });
    html += "</ol>";
    M.SESSIONS.forEach(function (s, i) {
      const topics = chunks[i] || [];
      const checked = data.plan[s.id] ? " checked" : "";
      html += '<label class="checkline"><input type="checkbox" data-action="plan" data-id="' + s.id + '"' + checked + ' /><span><b>' + esc(s.label) + " · " + esc(s.when) + " · " + esc(s.minutes) + "</b><ul>";
      topics.forEach(function (t) {
        html += "<li>" + esc(t.num) + " " + esc(t.name) + "</li>";
      });
      html += "</ul>On each miss, say the deciding rule before you read the explanation.";
      if (s.id === "thu") html += " Then run one 80-question mock with the timer on.";
      html += "</span></label>";
    });
    html += '<p class="note">Done stays saved on this browser. The topic list updates as your misses change.</p></div>';
    return html;
  }

  function weekCards(data) {
    let html = '<div class="card"><h2>Study order</h2><div class="week-list">';
    M.STUDY_ORDER.forEach(function (id) {
      const w = M.week(id);
      const st = weekStat(data, id);
      const width = st.acc == null ? 0 : Math.round(st.acc * 100);
      const share = (w.weight * 100).toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
      html += '<a class="card week" href="#/quiz/' + id + '"><span class="badge">' + esc(w.num) + '</span><span><b>' + esc(w.name) + "</b><br><span class=\"muted\">" + esc(w.blurb) + " · " + share + "% of questions · " + w.questions + " on the mock</span><div class=\"bar\"><i style=\"width:" + width + "%\"></i></div></span><span>" + (st.acc == null ? "Start" : pct(st.acc)) + "</span></a>";
    });
    html += "</div></div>";
    return html;
  }

  function side(data) {
    let floor = 0, practiced = 0, weight = 0;
    M.WEEKS.forEach(function (w) {
      const st = weekStat(data, w.id);
      if (st.acc == null) return;
      floor += st.acc * w.marks;
      practiced += st.acc * w.marks;
      weight += w.marks;
    });
    const hold = weight ? (practiced / weight) * 110 : null;
    const ranked = yields(data);
    const next = ranked[0];
    let html = '<div class="card"><h2>Adaptive practice</h2><p>This is the default session. High-priority questions come first. It leans on the subtopics you miss, brings a miss back after a few other questions, and adds a related question when you get one right.</p>';
    html += "<p><b>Focus next:</b> " + esc(next.num) + " · " + esc(next.name) + (next.acc == null ? " — not tried yet." : " — " + pct(next.acc) + " so far.") + "</p>";
    html += '<button class="btn" type="button" data-action="start-adaptive">Start adaptive practice</button>';
    html += "<h3>Weakest topics</h3><ul>";
    M.STUDY_ORDER.forEach(function (id) {
      const st = weekStat(data, id);
      html += "<li><b>" + esc(M.week(id).num) + "</b> " + (st.acc == null ? "not tried" : pct(st.acc)) + "</li>";
    });
    ranked.slice(0, 5).forEach(function (t) {
      html += "<li>" + esc(t.num) + " " + esc(t.name) + " — " + (t.acc == null ? "not tried" : pct(t.acc) + " on " + t.distinct) + "</li>";
    });
    html += "</ul></div>";
    html += '<div class="card"><h2>Scenarios</h2><p>The running example for each week, then exam-style questions on that example.</p><a class="btn" href="#/scenarios">Open scenarios</a></div>';
    html += '<div class="card"><h2>Minimum to pass</h2><p>About <b>36%</b> on Test 2 is the pass line used here: about <b>40 / 110</b>. Comfort target: <b>60%</b>, 66 / 110.</p>';
    if (hold == null) html += "<p>Answer a week quiz and this estimate will use your accuracy.</p>";
    else {
      html += "<p>If every unpracticed week scored zero: <b>" + marks(floor) + " / 110</b>.</p>";
      html += "<p>If every week matched the accuracy of the weeks you have practiced: <b>" + marks(hold) + " / 110</b>.</p>";
    }
    html += '<div class="btn-row"><a class="btn" href="#/mock">Full mock</a><a class="btn ghost" href="#/check">Checklist</a></div></div>';
    html += '<div class="card"><h2>Tonight</h2><p>Daily 20 is a 5-minute drill from questions you have missed.</p><a class="btn" href="#/drill">Start Daily 20</a></div>';
    html += '<div class="card"><h3>How the marks work</h3><p class="note">50 multiple choice at 1 mark. 15 ordering and 15 matching at 2 marks, 0.5 for each of 4 items. Cloud computing is not in the bank.</p></div>';
    return html;
  }

  function quizHome(arg) {
    const week = M.week(arg);
    if (!week) {
      let html = "<h1>Week quizzes</h1><p class=\"lede\">Study order from the course weight: object-oriented programming first, then software engineering, operating systems, languages, graphics, and games.</p><div class=\"week-list\">";
      M.STUDY_ORDER.forEach(function (id) {
        const w = M.week(id);
        html += '<a class="card week" href="#/quiz/' + id + '"><span class="badge">' + w.num + "</span><span><b>" + esc(w.name) + "</b><br><span class=\"muted\">" + esc(w.blurb) + "</span></span><span>Open</span></a>";
      });
      return html + "</div>";
    }
    const n = Qs.filter(function (q) { return q.week === week.id; }).length;
    return '<p class="eyebrow">' + esc(week.num) + "</p><h1>" + esc(week.name) + "</h1><p class=\"lede\">" + n + " questions in this bank, from the professor’s study notes and the week’s slides. Options are shuffled.</p>" +
      '<div class="card"><div class="btn-row">' +
      '<button class="btn" type="button" data-action="start-week" data-week="' + week.id + '" data-count="10">10 questions</button>' +
      '<button class="btn ghost" type="button" data-action="start-week" data-week="' + week.id + '" data-count="20">20 questions</button>' +
      '<button class="btn ghost" type="button" data-action="start-week" data-week="' + week.id + '" data-count="all">All</button>' +
      '<button class="btn ghost" type="button" data-action="start-missed" data-week="' + week.id + '">Missed only</button>' +
      '</div><p class="note">Check gives the deciding rule immediately. A correct answer stays quiet until you ask why.</p>' +
      '<p><a href="#/sheet/' + week.id + '">One-page cheat sheet</a> · <a href="#/cards/' + week.id + '">Flashcards</a></p></div>';
  }

  function mockHome() {
    return '<p class="eyebrow">Exam conditions</p><h1>Full Test 2 mock</h1>' +
      '<p class="lede">80 questions: 13, 13, 14, 16, 12, 12 across weeks 8 to 13, and 50 multiple choice, 15 ordering, 15 matching. Scored out of 110. 100 minutes. A new version draws a different set.</p>' +
      '<div class="card"><h2>Before you start</h2><ul>' +
      "<li>Multiple choice: find the deciding rule, then eliminate.</li>" +
      "<li>Ordering: each step should need the one before it.</li>" +
      "<li>Matching: separate terms that sound alike.</li>" +
      "<li>A scenario: write the start state, then apply every condition.</li>" +
      "<li>Flag and return is available when “no going back” is off.</li>" +
      "<li>Do not leave a question blank. A partial order or match can still earn 0.5.</li>" +
      "</ul>" +
      '<label class="checkline"><input id="noback" type="checkbox" /> <span>No going back. Default off, because it is not known whether LockDown Browser allows review.</span></label>' +
      '<div class="btn-row"><button class="btn" type="button" data-action="start-mock">Start a new mock</button><a class="btn ghost" href="#/check">Pre-test checklist</a></div>' +
      '<p class="note">The timer keeps running if you leave this page. Pace checkpoints appear at questions 20, 40, 60, and 80.</p></div>';
  }

  function checklist() {
    const data = Store.load();
    const items = [
      ["lockdown", "Install Respondus LockDown Browser on the Mac, and open it once before Thursday night."],
      ["webcam", "Test the webcam inside LockDown Browser. Check the lighting so your face is visible."],
      ["charger", "Pack the charger."],
      ["id", "Bring your student ID."],
      ["room", "Pick a quiet room for Friday 8:00–10:00 AM."],
      ["time", "Be ready before 8:00 AM Toronto time on Friday 18 December."]
    ];
    let html = "<h1>Pre-test checklist</h1><p class=\"lede\">Do the LockDown Browser and webcam test before Thursday night. This list is exam logistics, not a course note.</p><div class=\"card\">";
    items.forEach(function (item) {
      const on = data.checklist[item[0]] ? " checked" : "";
      html += '<label class="checkline"><input type="checkbox" data-action="checkitem" data-id="' + item[0] + '"' + on + " /><span>" + esc(item[1]) + "</span></label>";
    });
    html += "</div>";
    return html;
  }

  function studyHome() {
    return "<h1>Study</h1><div class=\"grid cards-3\">" +
      '<a class="card" href="#/drill"><h3>Daily 20</h3><p>Five minutes from your misses.</p></a>' +
      '<a class="card" href="#/pairs"><h3>Confusable pairs</h3><p>Program vs process, TCP vs UDP, and the other lookalikes.</p></a>' +
      '<a class="card" href="#/cards"><h3>Flashcards</h3><p>Missed cards come back sooner.</p></a>' +
      '<a class="card" href="#/sheet"><h3>Cheat sheets</h3><p>One page per week, for Friday 7 AM.</p></a>' +
      '<a class="card" href="#/scenarios"><h3>Scenarios</h3><p>The loan app, the charger, Snake, and the other running examples.</p></a>' +
      '<a class="card" href="#/weak"><h3>Weak-spot drill</h3><p>Ten questions from the topics you miss most.</p></a>' +
      '<a class="card" href="#/check"><h3>Checklist</h3><p>LockDown Browser, webcam, charger, ID.</p></a></div>';
  }

  function sheets(arg) {
    if (!arg) {
      let html = "<h1>Cheat sheets</h1><p>Print one on Thursday night. Friday 7 AM is for reading, not for new topics.</p><div class=\"week-list\">";
      M.STUDY_ORDER.forEach(function (id) {
        const w = M.week(id);
        html += '<a class="card week" href="#/sheet/' + id + '"><span class="badge">' + w.num + "</span><span><b>" + esc(w.name) + "</b></span><span>Open</span></a>";
      });
      return html + "</div>";
    }
    const sheet = Sheets.find(function (s) { return s.week === arg; });
    if (!sheet) return "<p>No sheet.</p>";
    document.body.classList.add("sheet-mode");
    let html = '<article class="sheet"><div class="btn-row no-print"><button class="btn" type="button" onclick="print()">Print</button><a class="btn ghost" href="#/sheet">All weeks</a></div>';
    html += "<h1>" + esc(sheet.title) + "</h1><div class=\"sheet-grid\">";
    sheet.blocks.forEach(function (b) {
      html += '<section class="card sheet-block"><h2>' + esc(b.h) + "</h2>";
      if (b.p) html += "<p>" + esc(b.p) + "</p>";
      if (b.ol) {
        html += "<ol>";
        b.ol.forEach(function (item) { html += "<li>" + esc(item) + "</li>"; });
        html += "</ol>";
      }
      if (b.rows) {
        html += "<table>";
        b.rows.forEach(function (row) { html += "<tr><th>" + esc(row[0]) + "</th><td>" + esc(row[1]) + "</td></tr>"; });
        html += "</table>";
      }
      html += "</section>";
    });
    html += "</div></article>";
    return html;
  }

  function cardsView(arg) {
    const weeks = arg ? [arg] : M.STUDY_ORDER;
    if (cardQueue.weekKey !== weeks.join()) {
      const data = Store.load();
      const now = Date.now();
      let due = [];
      let later = [];
      Cards.forEach(function (c) {
        if (weeks.indexOf(c.week) < 0) return;
        const srs = data.srs[c.id];
        if (!srs || srs.due <= now) due.push(c);
        else later.push(c);
      });
      cardQueue = shuffle(due).concat(later);
      cardQueue.weekKey = weeks.join();
      cardShowBack = false;
    }
    const card = cardQueue[0];
    if (!card) return "<h1>Flashcards</h1><p>You have finished this pile. Missed cards come back sooner. Leave and open the pile again after they are due, or switch weeks.</p>";
    const data = Store.load();
    const dueCount = Cards.filter(function (c) {
      if (weeks.indexOf(c.week) < 0) return false;
      const srs = data.srs[c.id];
      return !srs || srs.due <= Date.now();
    }).length;
    let html = '<p class="eyebrow">' + esc(M.week(card.week).num) + " · " + dueCount + " due</p><h1>Flashcards</h1>";
    html += '<div class="chips no-print">';
    html += '<a class="chip' + (arg ? "" : " on") + '" href="#/cards">All</a>';
    M.STUDY_ORDER.forEach(function (id) {
      html += '<a class="chip' + (arg === id ? " on" : "") + '" href="#/cards/' + id + '">' + M.week(id).num + "</a>";
    });
    html += "</div>";
    html += '<button class="card flash" type="button" data-action="flip">' + esc(cardShowBack ? card.back : card.front) + "</button>";
    html += '<p class="source">' + esc(card.source) + "</p>";
    if (cardShowBack) {
      html += '<div class="btn-row"><button class="btn bad" type="button" data-action="grade" data-grade="again">Missed it</button><button class="btn" type="button" data-action="grade" data-grade="good">Got it</button><button class="btn ghost" type="button" data-action="grade" data-grade="easy">Easy</button></div>';
    } else html += '<p class="note">Tap the card, then say whether you missed it. Missed cards return in this session.</p>';
    return html;
  }

  function gradeCard(grade) {
    const card = cardQueue[0];
    if (!card) return;
    const data = Store.load();
    const srs = data.srs[card.id] || { interval: 0, due: 0, lapses: 0 };
    const now = Date.now();
    if (grade === "again") {
      srs.lapses += 1;
      srs.interval = 0;
      srs.due = now + 10 * 60 * 1000;
      cardQueue.splice(0, 1);
      cardQueue.splice(Math.min(3, cardQueue.length), 0, card);
    } else if (grade === "good") {
      srs.interval = srs.interval ? srs.interval * 2.2 : 1;
      srs.due = now + srs.interval * 86400000;
      cardQueue.shift();
    } else {
      srs.interval = srs.interval ? Math.max(srs.interval * 2.6, 3) : 3;
      srs.due = now + srs.interval * 86400000;
      cardQueue.shift();
    }
    data.srs[card.id] = srs;
    Store.save(data);
    cardShowBack = false;
    paint();
  }

  function pairsView(arg) {
    if (!arg) {
      let html = "<h1>Confusable pairs</h1><p>The question is which rule separates the two terms.</p><div class=\"week-list\">";
      M.PAIRS.forEach(function (p) {
        const n = Qs.filter(function (q) { return q.pair === p.id; }).length;
        if (!n) return;
        html += '<a class="card week" href="#/pairs/' + p.id + '"><span class="badge">' + M.week(p.week).num + "</span><span><b>" + esc(p.name) + "</b><br><span class=\"muted\">" + n + " questions</span></span><span>Drill</span></a>";
      });
      return html + "</div>";
    }
    const pair = M.PAIRS.find(function (p) { return p.id === arg; });
    const list = Qs.filter(function (q) { return q.pair === arg; });
    if (!pair || !list.length) return "<p>No questions for that pair.</p>";
    return "<h1>" + esc(pair.name) + "</h1><p>" + list.length + " questions.</p>" +
      '<button class="btn" type="button" data-action="start-pair" data-pair="' + esc(arg) + '">Start this drill</button>';
  }

  function drillQuestions() {
    const data = Store.load();
    const ids = {};
    data.mistakes.forEach(function (m) { ids[m.id] = true; });
    Object.keys(data.questions).forEach(function (id) {
      if (data.questions[id].lastWrong) ids[id] = true;
    });
    let list = Qs.filter(function (q) { return ids[q.id]; });
    if (list.length < 8) {
      let weakest = M.STUDY_ORDER[0];
      let worst = 2;
      M.STUDY_ORDER.forEach(function (id) {
        const st = weekStat(data, id);
        const acc = st.acc == null ? 0.4 : st.acc;
        if (acc < worst) { worst = acc; weakest = id; }
      });
      const extra = Qs.filter(function (q) { return q.week === weakest && !ids[q.id]; });
      list = list.concat(shuffle(extra).slice(0, 20 - list.length));
    }
    return shuffle(list).slice(0, 20);
  }

  function weakQuestions() {
    const data = Store.load();
    const ranked = yields(data).filter(function (t) { return t.distinct >= 2; });
    const topics = (ranked.length ? ranked : yields(data)).slice(0, 3).map(function (t) { return t.id; });
    return shuffle(Qs.filter(function (q) { return topics.indexOf(q.topic) >= 0; })).slice(0, 10);
  }

  function progress() {
    const data = Store.load();
    let html = "<h1>Progress</h1>";
    const rows = M.STUDY_ORDER.map(function (id) {
      const st = weekStat(data, id);
      return { id: id, name: M.week(id).num, acc: st.acc, distinct: st.distinct };
    });
    const ranked = rows.filter(function (r) { return r.acc != null; }).slice().sort(function (a, b) { return a.acc - b.acc; });
    html += '<div class="card"><h2>Weeks</h2>' + barChart(rows) + "</div>";
    if (ranked.length) {
      html += '<div class="card"><p>Hardest week so far: <b>' + esc(M.week(ranked[0].id).name) + "</b> at " + pct(ranked[0].acc) + ".</p>";
      html += "<p>Strongest week so far: <b>" + esc(M.week(ranked[ranked.length - 1].id).name) + "</b> at " + pct(ranked[ranked.length - 1].acc) + ".</p></div>";
    }
    html += '<div class="card"><h2>Mock scores</h2>' + mockChart(data.mocks) + "<p class=\"note\">The lower line is the 36% pass line. The upper line is the 60% comfort target.</p></div>";
    const weak = yields(data).filter(function (t) { return t.distinct >= 1 && (t.acc == null || t.acc < 0.8); }).slice(0, 6);
    html += '<div class="card"><h2>Weakest topics</h2>';
    if (!weak.length) html += "<p>They show up after a few misses.</p>";
    else {
      html += "<ul>";
      weak.forEach(function (t) { html += "<li>" + esc(t.num) + " " + esc(t.name) + " — " + (t.acc == null ? "unfinished" : pct(t.acc)) + "</li>"; });
      html += "</ul>";
    }
    html += '<a class="btn" href="#/weak">Drill these</a></div>';
    html += '<div class="card"><h2>Mistakes notebook</h2>';
    if (!data.mistakes.length) html += "<p>Wrong answers land here, with the question still in the bank so you can retry it.</p>";
    else {
      html += "<ul>";
      data.mistakes.slice(0, 30).forEach(function (m) {
        html += '<li><button class="btn ghost" type="button" data-action="retry-one" data-id="' + esc(m.id) + '">' + esc(M.week(m.week).num) + "</button> " + esc(m.prompt) + "</li>";
      });
      html += "</ul>";
    }
    html += "</div>";
    html += '<div class="btn-row no-print"><button class="btn ghost" type="button" data-action="export">Export progress</button><button class="btn ghost" type="button" data-action="import">Import</button><button class="btn bad" type="button" data-action="reset">Reset this browser</button></div>';
    html += '<input id="importFile" type="file" accept="application/json" hidden />';
    return html;
  }

  function barChart(rows) {
    let html = '<svg class="diagram" viewBox="0 0 640 220" role="img" aria-label="Accuracy by week">';
    rows.forEach(function (r, i) {
      const y = 16 + i * 34;
      const w = r.acc == null ? 0 : Math.max(4, r.acc * 460);
      html += '<text x="0" y="' + (y + 16) + '">' + esc(r.name) + "</text>";
      html += '<rect x="70" y="' + y + '" width="460" height="18" rx="6" style="fill:var(--line);stroke:none"></rect>';
      html += '<rect x="70" y="' + y + '" width="' + w + '" height="18" rx="6" style="fill:var(--accent);stroke:none"></rect>';
      html += '<text x="540" y="' + (y + 14) + '">' + (r.acc == null ? "—" : pct(r.acc)) + "</text>";
    });
    html += "</svg>";
    return html;
  }

  function mockChart(mocks) {
    const list = mocks.slice().reverse();
    if (!list.length) return "<p>Finish a mock and the dots will land against the two lines.</p>";
    const w = 640, h = 220, pad = 28;
    let html = '<svg class="diagram" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Mock scores against 36 percent and 60 percent">';
    [0.36, 0.6].forEach(function (line) {
      const y = pad + (1 - line) * (h - pad * 2);
      html += '<line x1="' + pad + '" y1="' + y + '" x2="' + (w - pad) + '" y2="' + y + '" />';
      html += '<text x="' + (w - pad - 70) + '" y="' + (y - 4) + '">' + Math.round(line * 100) + "%</text>";
    });
    list.forEach(function (m, i) {
      const x = pad + (list.length === 1 ? (w - pad * 2) / 2 : (i / (list.length - 1)) * (w - pad * 2));
      const p = m.max ? m.earned / m.max : 0;
      const y = pad + (1 - Math.max(0, Math.min(1, p))) * (h - pad * 2);
      html += '<circle cx="' + x + '" cy="' + y + '" r="6" style="fill:var(--accent)"></circle>';
    });
    html += "</svg>";
    return html;
  }

  function scenarioStat(data, weekId) {
    let total = 0, distinct = 0, earned = 0, max = 0;
    Qs.forEach(function (q) {
      if (!q.scenario || q.week !== weekId) return;
      total += 1;
      const row = data.questions[q.id];
      if (!row || !row.seen) return;
      distinct += 1;
      earned += row.earnedHalves;
      max += row.maxHalves;
    });
    return { total: total, distinct: distinct, acc: max ? earned / max : null };
  }

  function scenarioHome() {
    const data = Store.load();
    const pages = window.INFOScenarios.WEEKS;
    let html = "<h1>Scenarios</h1>";
    html += "<p class=\"lede\">Test 2 asks you to apply a rule to a situation. Each week below is the example the professor kept using, then the words that tell you which rule the question wants.</p>";
    html += '<div class="card"><h2>Scenario mix</h2><p>Sixteen scenario questions from all six weeks. Missed subtopics are more likely to appear, and a miss comes back after a few other questions.</p>';
    html += '<button class="btn" type="button" data-action="start-scenario-mix">Start scenario mix</button></div>';
    html += '<div class="week-list">';
    M.STUDY_ORDER.forEach(function (id) {
      const page = pages.find(function (item) { return item.week === id; });
      const w = M.week(id);
      const st = scenarioStat(data, id);
      html += '<a class="card week" href="#/scenarios/' + id + '"><span class="badge">' + esc(w.num) + '</span><span><b>' + esc(page.title) + '</b><br><span class="muted">' + esc(w.name) + " · " + st.total + " scenario questions" + (st.acc == null ? "" : " · " + pct(st.acc)) + "</span></span><span>Open</span></a>";
    });
    html += "</div>";
    return html;
  }

  function scenarioWeek(id) {
    const page = window.INFOScenarios.week(id);
    const week = M.week(id);
    if (!page || !week) return "<p>No scenario for that week.</p>";
    const data = Store.load();
    const st = scenarioStat(data, id);
    let html = '<p class="eyebrow">' + esc(week.num) + " · " + esc(week.name) + '</p><h1>' + esc(page.title) + "</h1>";
    html += '<p class="lede">' + esc(page.lead) + "</p>";
    html += '<p><a href="#/scenarios">All scenarios</a></p>';
    page.scenes.forEach(function (scene) {
      html += '<section class="card"><h2>' + esc(scene.name) + "</h2><ol>";
      scene.steps.forEach(function (step) { html += "<li>" + esc(step) + "</li>"; });
      html += '</ol><p class="source">' + esc(scene.source) + "</p>";
      html += voiceControls("walk-" + id + "-" + page.scenes.indexOf(scene), walkScript(scene.name, scene.steps));
      html += "</section>";
    });
    html += '<section class="card"><h2>Where each idea shows up</h2><table><tr><th>Idea</th><th>In this scenario</th></tr>';
    page.rows.forEach(function (row) {
      html += "<tr><th>" + esc(row[0]) + "</th><td>" + esc(row[1]) + "</td></tr>";
    });
    html += "</table>";
    if (page.diagram && window.INFODiagrams.has(page.diagram)) html += window.INFODiagrams.render(page.diagram);
    html += "</section>";
    html += '<section class="card"><h2>How to attack scenario questions</h2><p>Find the clue, then name the concept before you look at the choices.</p><table><tr><th>If you see</th><th>It points to</th></tr>';
    page.clues.forEach(function (row) {
      html += "<tr><td>" + esc(row[0]) + "</td><td>" + esc(row[1]) + "</td></tr>";
    });
    html += "</table></section>";
    html += '<section class="card"><h2>Practice this scenario</h2><p>' + st.total + " questions, high priority, mixed multiple choice, ordering, and matching." + (st.acc == null ? "" : " Your accuracy on the ones you have tried: " + pct(st.acc) + ".") + "</p>";
    html += '<button class="btn" type="button" data-action="start-scenario" data-week="' + esc(id) + '">Start ' + esc(week.num) + " scenarios</button></section>";
    return html;
  }

  function paint() {
    releaseIfQuestionChanged();
    window.clearInterval(timerId);
    document.body.classList.remove("sheet-mode");
    const r = route();
    let tab = "study";
    if (r.name === "run") {
      if (live && (live.mode === "scenario" || live.mode === "scenario-mix")) tab = "scenarios";
      else if (live && live.mode === "mock") tab = "mock";
      else tab = "quiz";
    } else if (r.name === "home") tab = "home";
    else if (r.name === "scenarios") tab = "scenarios";
    else if (["quiz", "mock", "progress"].indexOf(r.name) >= 0) tab = r.name;
    document.querySelectorAll("[data-tab]").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-tab") === tab); });
    document.querySelectorAll(".desk-nav a").forEach(function (a) {
      const href = a.getAttribute("href");
      a.classList.toggle("active", href === "#/" + (r.name === "home" ? "" : r.name) || (r.name === "home" && href === "#/"));
    });
    let html = "";
    if (r.name === "home") html = home();
    else if (r.name === "quiz") html = quizHome(r.arg);
    else if (r.name === "mock") html = mockHome();
    else if (r.name === "check") html = checklist();
    else if (r.name === "study") html = studyHome();
    else if (r.name === "sheet") html = sheets(r.arg);
    else if (r.name === "cards") html = cardsView(r.arg);
    else if (r.name === "pairs") html = pairsView(r.arg);
    else if (r.name === "drill") {
      html = "<h1>Daily 20</h1><p>Up to 20 questions from your misses, with a 5-minute timer. If the notebook is still short, the rest come from your weakest week.</p>" +
        '<button class="btn" type="button" data-action="start-drill">Start</button>';
    } else if (r.name === "weak") {
      html = "<h1>Weak-spot drill</h1><p>Ten questions from the topics with the lowest accuracy.</p>" +
        '<button class="btn" type="button" data-action="start-weak">Start</button>';
    }     else if (r.name === "run") html = runner();
    else if (r.name === "progress") html = progress();
    else if (r.name === "scenarios") html = r.arg ? scenarioWeek(r.arg) : scenarioHome();
    else html = home();
    main.innerHTML = html;
    syncVoiceButtons();
    const titles = { home: "INFO Test 2 Prep", quiz: "Quiz · INFO Test 2 Prep", mock: "Mock · INFO Test 2 Prep", scenarios: "Scenarios · INFO Test 2 Prep", progress: "Progress · INFO Test 2 Prep", study: "Study · INFO Test 2 Prep", run: (live && live.title ? live.title + " · " : "") + "INFO Test 2 Prep" };
    document.title = titles[r.name] || "INFO Test 2 Prep";
    if (r.name === "home" || (r.name === "run" && live && live.deadline && !live.done)) {
      timerId = window.setInterval(tick, 250);
    }
  }

  function tick() {
    const r = route();
    if (r.name === "home") {
      const left = S.examStart().getTime() - Date.now();
      const d = document.getElementById("cd-d");
      if (!d || left < 0) return;
      d.textContent = Math.floor(left / 86400000);
      document.getElementById("cd-h").textContent = Math.floor((left % 86400000) / 3600000);
      document.getElementById("cd-m").textContent = Math.floor((left % 3600000) / 60000);
      document.getElementById("cd-s").textContent = Math.floor((left % 60000) / 1000);
    }
    if (r.name === "run" && live && live.deadline && !live.done) {
      const remain = live.deadline - Date.now();
      const el = document.getElementById("timer");
      if (el) el.textContent = clock(remain);
      const pace = document.getElementById("pace");
      if (pace && live.mode === "mock") {
        const at = live.index + 1;
        const target = Math.min(live.items.length, Math.floor((Date.now() - live.started) / 75000) + 1);
        const behind = target - at;
        pace.textContent = "Question " + at + " · target about Q" + target + " · " + (behind > 0 ? behind + " behind the 75-second pace" : behind < 0 ? Math.abs(behind) + " ahead of the 75-second pace" : "on the 75-second pace") + ".";
      }
      if (remain <= 0) finishSession();
    }
  }

  function move(index, dir) {
    const q = current();
    const arr = (live.responses[q.id] || q.items).slice();
    const j = index + dir;
    if (j < 0 || j >= arr.length) return;
    const tmp = arr[index];
    arr[index] = arr[j];
    arr[j] = tmp;
    live.responses[q.id] = arr;
    saveLive();
    paint();
  }

  document.body.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    if (action === "speak") {
      playVoice(btn.getAttribute("data-audio"), btn.getAttribute("data-text"));
      return;
    }
    if (action === "rate") {
      voiceRate = Number(btn.getAttribute("data-rate")) || 1;
      player.playbackRate = voiceRate;
      try { localStorage.setItem("info15514-voice-rate", String(voiceRate)); } catch (e) {}
      syncVoiceButtons();
      return;
    }
    if (action === "voice-pause") {
      if (btn.getAttribute("data-audio") === player.dataset.id) togglePause();
      return;
    }
    if (action === "voice-stop") {
      if (btn.getAttribute("data-audio") === player.dataset.id) stopVoice();
      return;
    }
    if (action === "why") {
      const box = document.getElementById("why");
      if (box) {
        if (!box.hidden) stopVoice();
        box.hidden = !box.hidden;
      }
      return;
    }
    if (action === "toggle-why") {
      const box = document.getElementById("why-" + btn.getAttribute("data-id"));
      if (box) {
        if (!box.hidden) stopVoice();
        box.hidden = !box.hidden;
      }
      return;
    }
    if (action === "choose") {
      const q = current();
      if (!q || live.revealed[q.id]) return;
      live.responses[q.id] = btn.getAttribute("data-value");
      saveLive();
      paint();
      return;
    }
    if (action === "up") { move(Number(btn.getAttribute("data-index")), -1); return; }
    if (action === "down") { move(Number(btn.getAttribute("data-index")), 1); return; }
    if (action === "check") {
      const q = current();
      if (!q) return;
      const result = scoreCurrentInto(Store.load());
      live.revealed[q.id] = true;
      if (result) adaptAfter(q, result);
      saveLive();
      paint();
      return;
    }
    if (action === "next") {
      if (live.noBack && live.tutor === false) {
        /* answer is whatever is stored */
      }
      if (live.index < live.items.length - 1) {
        live.index += 1;
        saveLive();
        paint();
      }
      return;
    }
    if (action === "finish") {
      try { finishSession(); }
      catch (err) { main.innerHTML = "<p class=\"bad-line\">" + esc(err && err.message ? err.message : err) + "</p>"; }
      return;
    }
    if (action === "flag") {
      const q = current();
      live.flags[q.id] = !live.flags[q.id];
      saveLive();
      paint();
      return;
    }
    if (action === "jump") {
      const i = Number(btn.getAttribute("data-index"));
      if (live.noBack && i < live.index) return;
      live.index = i;
      saveLive();
      paint();
      return;
    }
    if (action === "start-week") {
      const week = btn.getAttribute("data-week");
      let list = S.orderByPriority(Qs.filter(function (q) { return q.week === week; }), S.mulberry32(Date.now()));
      const count = btn.getAttribute("data-count");
      if (count !== "all") list = list.slice(0, Number(count));
      startSession({ mode: "quiz", tutor: true, title: M.week(week).name, week: week, questions: list });
      return;
    }
    if (action === "start-adaptive") {
      startSession({ mode: "adaptive", tutor: true, title: "Adaptive practice", questions: adaptiveList() });
      return;
    }
    if (action === "start-scenario") {
      const week = btn.getAttribute("data-week");
      const list = Qs.filter(function (q) { return q.scenario && q.week === week; });
      if (!list.length) return;
      startSession({ mode: "scenario", tutor: true, title: M.week(week).name + " scenarios", week: week, questions: list });
      return;
    }
    if (action === "start-scenario-mix") {
      startSession({ mode: "scenario-mix", tutor: true, title: "Scenario mix", questions: scenarioMix(16) });
      return;
    }
    if (action === "start-missed") {
      const week = btn.getAttribute("data-week");
      const data = Store.load();
      let list = Qs.filter(function (q) { return q.week === week && data.questions[q.id] && data.questions[q.id].lastWrong; });
      if (!list.length) list = Qs.filter(function (q) { return q.week === week; }).slice(0, 10);
      startSession({ mode: "quiz", tutor: true, title: M.week(week).name + " · missed", week: week, questions: shuffle(list) });
      return;
    }
    if (action === "start-pair") {
      const arg = btn.getAttribute("data-pair");
      const pair = M.PAIRS.find(function (p) { return p.id === arg; });
      const list = shuffle(Qs.filter(function (q) { return q.pair === arg; })).slice(0, 8);
      if (pair && list.length) startSession({ mode: "pairs", tutor: true, title: pair.name, week: pair.week, questions: list });
      return;
    }
    if (action === "start-drill") {
      startSession({ mode: "drill", tutor: true, title: "Daily 20", minutes: 5, questions: drillQuestions() });
      return;
    }
    if (action === "start-weak") {
      const qs = weakQuestions();
      startSession({ mode: "weak", tutor: true, title: "Weak-spot drill", questions: qs.length ? qs : shuffle(Qs).slice(0, 10) });
      return;
    }
    if (action === "start-mock") {
      const noback = document.getElementById("noback");
      const drawn = S.drawMock(Qs, Date.now());
      startSession({
        mode: "mock", tutor: false, title: "Mock " + String(drawn.seed).slice(-4),
        minutes: 100, noBack: !!(noback && noback.checked), questions: drawn.questions, seed: drawn.seed
      });
      return;
    }
    if (action === "retry-missed") {
      const ids = live.detail.filter(function (d) { return d.earned < d.max; }).map(function (d) { return d.id; });
      const list = ids.map(byId).filter(Boolean);
      startSession({ mode: "quiz", tutor: true, title: "Missed questions", questions: list });
      return;
    }
    if (action === "retry-one") {
      const q = byId(btn.getAttribute("data-id"));
      if (q) startSession({ mode: "quiz", tutor: true, title: "One from the notebook", week: q.week, questions: [q] });
      return;
    }
    if (action === "flip") { cardShowBack = !cardShowBack; paint(); return; }
    if (action === "grade") { gradeCard(btn.getAttribute("data-grade")); return; }
    if (action === "export") {
      const blob = new Blob([Store.exportJson(Store.load())], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "info15514-progress.json";
      a.click();
      return;
    }
    if (action === "import") { document.getElementById("importFile").click(); return; }
    if (action === "reset") {
      if (confirm("Erase Test 2 progress saved in this browser?")) {
        Store.reset();
        live = null;
        saveLive();
        cardQueue = [];
        paint();
      }
    }
  });

  document.body.addEventListener("input", function (e) {
    const t = e.target;
    if (!t || t.getAttribute("data-action") !== "scrub") return;
    if (voiceKind !== "mp3" || !player.duration || !isFinite(player.duration)) return;
    if (t.getAttribute("data-audio") !== player.dataset.id) return;
    scrubbing = true;
    player.currentTime = (Number(t.value) / 1000) * player.duration;
  });
  document.body.addEventListener("pointerup", function () { scrubbing = false; });

  document.body.addEventListener("change", function (e) {
    const t = e.target;
    if (t.getAttribute("data-action") === "plan") {
      const data = Store.load();
      data.plan[t.getAttribute("data-id")] = t.checked;
      Store.save(data);
    }
    if (t.getAttribute("data-action") === "checkitem") {
      const data = Store.load();
      data.checklist[t.getAttribute("data-id")] = t.checked;
      Store.save(data);
    }
    if (t.getAttribute("data-action") === "match") {
      const q = current();
      if (!q) return;
      const resp = Object.assign({}, live.responses[q.id] || {});
      const value = t.value;
      if (!value) delete resp[t.getAttribute("data-left")];
      else resp[t.getAttribute("data-left")] = value;
      live.responses[q.id] = resp;
      saveLive();
    }
    if (t.id === "importFile" && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const incoming = JSON.parse(String(reader.result));
          if (!incoming || typeof incoming !== "object" || !incoming.questions) throw new Error("shape");
          const base = Store.blank();
          Object.keys(base).forEach(function (k) { if (incoming[k] == null) incoming[k] = base[k]; });
          Store.save(incoming);
          paint();
        } catch (err) {
          alert("That file is not a Test 2 progress export.");
        }
      };
      reader.readAsText(t.files[0]);
    }
  });

  document.body.addEventListener("dragstart", function (e) {
    const row = e.target.closest(".row[data-index]");
    if (!row || !live || live.done) return;
    e.dataTransfer.setData("text/plain", row.getAttribute("data-index"));
  });
  document.body.addEventListener("dragover", function (e) {
    if (e.target.closest(".row[data-index]")) e.preventDefault();
  });
  document.body.addEventListener("drop", function (e) {
    const row = e.target.closest(".row[data-index]");
    if (!row || !live) return;
    e.preventDefault();
    const from = Number(e.dataTransfer.getData("text/plain"));
    const to = Number(row.getAttribute("data-index"));
    if (Number.isNaN(from) || from === to) return;
    const q = current();
    const arr = (live.responses[q.id] || []).slice();
    const item = arr.splice(from, 1)[0];
    arr.splice(to, 0, item);
    live.responses[q.id] = arr;
    saveLive();
    paint();
  });

  document.addEventListener("keydown", function (e) {
    if ((e.key === " " || e.code === "Space") && clipState(player.dataset.id) !== "idle") {
      if (e.target.closest("input, textarea, select")) return;
      e.preventDefault();
      togglePause();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest("input, select, textarea")) return;
    const r = route();
    if (r.name !== "run" || !live || live.done) return;
    const q = current();
    if (!q) return;
    if (q.type === "mcq" && !live.revealed[q.id] && "1234".indexOf(e.key) >= 0) {
      const opt = q.options[Number(e.key) - 1];
      if (opt) {
        live.responses[q.id] = opt;
        saveLive();
        paint();
      }
      e.preventDefault();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (live.tutor && !live.revealed[q.id]) {
        const result = scoreCurrentInto(Store.load());
        live.revealed[q.id] = true;
        if (result) adaptAfter(q, result);
        saveLive();
        paint();
      } else if (live.index < live.items.length - 1) {
        stopVoice();
        live.index += 1;
        saveLive();
        paint();
      } else finishSession();
    } else if ((e.key === "f" || e.key === "F") && live.mode === "mock") {
      live.flags[q.id] = !live.flags[q.id];
      saveLive();
      paint();
    }
  });

  if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = function () { window.speechSynthesis.getVoices(); };

  document.getElementById("themeBtn").addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("info15514-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#12161c" : "#f4efe6");
  });

  window.addEventListener("hashchange", function () {
    if (route().name !== "cards") cardQueue = [];
    stopVoice();
    paint();
  });
  paint();
})();
