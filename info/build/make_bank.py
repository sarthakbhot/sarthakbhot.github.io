#!/usr/bin/env python3
"""Build info/js/bank.js, cards.js, and sheets.js from the week sources."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "js"

ns = {}
exec((ROOT / "bank_header.py").read_text(), ns)
for name in ("w8.py", "w9.py", "w10.py", "w11.py", "w12.py", "w13.py"):
    exec((ROOT / name).read_text(), ns)

original = ns["QUESTIONS"]
for i, q in enumerate(original, 1):
    q["id"] = f"{q['week']}-{q['type']}-{i:03d}"

DROP = {
    "Does this class ask you to memorize CPU scheduling algorithms?",
    "What does the lab say about installing sqlite3?",
}
# Lab trivia and a question about the course, not a tested concept.
original_kept = [q for q in original if q["prompt"] not in DROP]
ns["QUESTIONS"] = original_kept
before_extra = len(original_kept)
exec((ROOT / "extra.py").read_text(), ns)
questions = ns["QUESTIONS"]
new_questions = questions[before_extra:]
for j, q in enumerate(new_questions, 1):
    q["id"] = f"{q['week']}-{q['type']}-n{j:03d}"
before_batch2 = len(ns["QUESTIONS"])
exec((ROOT / "extra2.py").read_text(), ns)
questions = ns["QUESTIONS"]
batch2 = questions[before_batch2:]
for j, q in enumerate(batch2, 1):
    q["id"] = f"{q['week']}-{q['type']}-b{j:03d}"
if len(batch2) < 200:
    raise SystemExit("Need at least 200 questions in extra2, have " + str(len(batch2)))
before_scenarios = len(ns["QUESTIONS"])
exec((ROOT / "scenarios.py").read_text(), ns)
questions = ns["QUESTIONS"]
scenario_batch = questions[before_scenarios:]
for j, q in enumerate(scenario_batch, 1):
    q["id"] = f"{q['week']}-{q['type']}-s{j:03d}"
    if not q.get("scenario"):
        raise SystemExit("Scenario question missing flag: " + q["prompt"][:60])
from collections import Counter
scenario_counts = Counter(q["week"] for q in scenario_batch)
for week, minimum in (("w8", 16), ("w9", 16), ("w10", 20), ("w11", 22), ("w12", 15), ("w13", 15)):
    if scenario_counts[week] < minimum:
        raise SystemExit(week + " scenarios " + str(scenario_counts[week]) + " < " + str(minimum))

MEDIUM_BITS = (
    "mkdir -p", "tilde", "ps and top", "WinGet", "apk or dnf",
    "Unix-like", "underscore", "GPU", "graphics card",
    "What did cls", "what does dir", "4096", "frames per second",
    "application programming interface", "Photoshop", "Task Manager",
    "Get-ChildItem", "bonus of 0.25", "without searching",
    "sqlite", "command -v", "JSLinux",
    "What does the -p", "Where does the tilde", "redirected with",
    "Which tools help you observe", "Which tool provides search",
    "Unix-like, not identical", "Does an underscore",
    "What is true about the GPU", "What is WebGL",
    "2D image editing", "free engine", "commercial engine",
)
for q in questions:
    explicit = q.pop("_explicit", False)
    if q.get("priority") not in ("high", "medium", "low"):
        q["priority"] = "high"
    if not explicit and q["type"] == "mcq" and any(bit in q["prompt"] for bit in MEDIUM_BITS):
        q["priority"] = "medium"
    q["subtopic"] = q["topic"]
cards = ns["CARDS"]
sheets = ns["SHEETS"]

BANNED = re.compile(
    r"cloud computing|\biaas\b|\bpaas\b|\bsaas\b|load balancer|\bcdn\b|horizontal scaling|next hop",
    re.I,
)

TOPICS = {
    "os-services", "processes", "paths", "packages",
    "lang-concepts", "paradigms", "lang-choice", "domain-objects",
    "sdlc", "requirements", "scrum", "github",
    "trace-rules", "oop-model", "testing", "history-price",
    "geometry", "pipeline", "light", "animation",
    "gdd-engine", "graphics-net", "game-ai",
}
WEEKS = ["w8", "w9", "w10", "w11", "w12", "w13"]
need = {"mcq": 22, "order": 6, "match": 6}

counts = {w: {"mcq": 0, "order": 0, "match": 0} for w in WEEKS}
seen_prompts = {}
ids = []
for i, q in enumerate(questions, 1):
    blob = json.dumps(q)
    if BANNED.search(blob):
        raise SystemExit("Banned cloud wording in: " + q["prompt"][:80])
    if q["week"] not in WEEKS:
        raise SystemExit("Bad week " + q["week"])
    if q["topic"] not in TOPICS:
        raise SystemExit("Bad topic " + q["topic"] + " in " + q["prompt"][:60])
    if not q["rule"] or not q["why"] or not q["source"]:
        raise SystemExit("Missing explanation: " + q["prompt"][:60])
    key = (q["week"], q["type"], q["prompt"])
    if key in seen_prompts:
        raise SystemExit("Duplicate prompt: " + q["prompt"][:80])
    seen_prompts[key] = True
    if q.get("priority") not in ("high", "medium", "low"):
        raise SystemExit("Missing priority: " + q["prompt"][:60])
    counts[q["week"]][q["type"]] += 1

problems = []
for w in WEEKS:
    total = sum(counts[w].values())
    if total < 40:
        problems.append(f"{w} has {total} questions")
    for t, n in need.items():
        if counts[w][t] < n:
            problems.append(f"{w} {t} has {counts[w][t]}, need {n}")
if problems:
    raise SystemExit("Bank too small:\n" + "\n".join(problems))

for c in cards:
    if c["week"] not in WEEKS or not c["front"] or not c["back"]:
        raise SystemExit("Bad card")
    c["id"] = c["week"] + "-card-" + re.sub(r"[^a-z0-9]+", "-", c["front"].lower()).strip("-")[:40]

def emit(name, key, data):
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    text = (
        "(function (root) {\n  root." + key + " = " + payload + ";\n"
        "  if (typeof module !== 'undefined' && module.exports) module.exports = root." + key + ";\n"
        "})(typeof globalThis !== 'undefined' ? globalThis : this);\n"
    )
    (OUT / name).write_text(text, encoding="utf-8")
    print(name, len(data), "items", len(text), "chars")

emit("bank.js", "INFO_QUESTIONS", questions)
emit("cards.js", "INFO_CARDS", cards)
emit("sheets.js", "INFO_SHEETS", sheets)

print("TOTAL", len(questions), "NEW", len(new_questions), "DROPPED", len(original) - before_extra)
if len(new_questions) < 200:
    raise SystemExit("Need at least 200 new questions, have " + str(len(new_questions)))
from collections import Counter
pri = Counter(q["priority"] for q in questions)
print("PRIORITY", dict(pri))
for w in WEEKS:
    c = counts[w]
    print(w, "mcq", c["mcq"], "order", c["order"], "match", c["match"], "sum", sum(c.values()))
