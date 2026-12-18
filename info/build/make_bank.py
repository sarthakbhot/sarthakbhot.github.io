#!/usr/bin/env python3
"""Build the Test 2 bank from the study notes and the weekly slides only."""
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "js"

ns = {}
exec((ROOT / "bank_header.py").read_text(), ns)
exec((ROOT / "notes_bank.py").read_text(), ns)
exec((ROOT / "notes_items.py").read_text(), ns)
exec((ROOT / "notes_more.py").read_text(), ns)
exec((ROOT / "notes_fill.py").read_text(), ns)
exec((ROOT / "notes_extra.py").read_text(), ns)
exec((ROOT / "notes_defs.py").read_text(), ns)
questions = ns["QUESTIONS"]
for i, q in enumerate(questions, 1):
    q["id"] = f"{q['week']}-{q['type']}-{i:03d}"
    q["subtopic"] = q["topic"]
    if q.get("situation"):
        q["scenario"] = True
    else:
        q["scenario"] = False
        q["situation"] = ""

# Cheat sheets and flashcards stay sourced from the week files.
card_ns = {}
exec((ROOT / "bank_header.py").read_text(), card_ns)
for name in ("w8.py", "w9.py", "w10.py", "w11.py", "w12.py", "w13.py"):
    exec((ROOT / name).read_text(), card_ns)
cards = card_ns["CARDS"]
sheets = card_ns["SHEETS"]

BANNED = re.compile(
    r"cloud computing|\biaas\b|\bpaas\b|\bsaas\b|load balancer|\bcdn\b|horizontal scaling|next hop|"
    r"\bhe said\b|\bhe told\b|\bhe called\b|\bhe gave\b|\bin class\b|\bthe demo\b|"
    r"console snake|letter o\b|guelph|truck and a sedan",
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
counts = {w: {"mcq": 0, "order": 0, "match": 0} for w in WEEKS}
seen = {}
for q in questions:
    blob = json.dumps(q)
    if BANNED.search(q["prompt"] + " " + (q.get("situation") or "")):
        raise SystemExit("Vague or out-of-scope wording: " + q["prompt"][:90])
    if re.search(r"cloud computing|\biaas\b|\bpaas\b|\bsaas\b|load balancer", blob, re.I):
        raise SystemExit("Cloud wording: " + q["prompt"][:80])
    if q["week"] not in WEEKS or q["topic"] not in TOPICS:
        raise SystemExit("Bad week/topic: " + q["prompt"][:60])
    if not q["rule"] or not q["why"] or not q["source"]:
        raise SystemExit("Missing explanation: " + q["prompt"][:60])
    if q["scenario"] and len(q.get("situation") or "") < 80:
        raise SystemExit("Scenario box too thin: " + q["prompt"][:60])
    key = (q["week"], q["type"], q["prompt"])
    if key in seen:
        raise SystemExit("Duplicate prompt: " + q["prompt"][:80])
    seen[key] = True
    counts[q["week"]][q["type"]] += 1

if not 300 <= len(questions) <= 450:
    raise SystemExit("Bank size " + str(len(questions)) + " is outside 300-450")
problems = []
for w in WEEKS:
    total = sum(counts[w].values())
    if total < 40:
        problems.append(f"{w} has {total}")
    for t, n in (("mcq", 16), ("order", 6), ("match", 6)):
        if counts[w][t] < n:
            problems.append(f"{w} {t} has {counts[w][t]}")
if problems:
    raise SystemExit("\n".join(problems))

for c in cards:
    c["id"] = c["week"] + "-card-" + re.sub(r"[^a-z0-9]+", "-", c["front"].lower()).strip("-")[:40]

def emit(name, key, data):
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    text = (
        "(function (root) {\n  root." + key + " = " + payload + ";\n"
        "  if (typeof module !== 'undefined' && module.exports) module.exports = root." + key + ";\n"
        "})(typeof globalThis !== 'undefined' ? globalThis : this);\n"
    )
    (OUT / name).write_text(text, encoding="utf-8")
    print(name, len(data), "items")

emit("bank.js", "INFO_QUESTIONS", questions)
emit("cards.js", "INFO_CARDS", cards)
emit("sheets.js", "INFO_SHEETS", sheets)
print("TOTAL", len(questions), "SCENARIO", sum(1 for q in questions if q["scenario"]))
print("PRIORITY", dict(Counter(q["priority"] for q in questions)))
for w in WEEKS:
    c = counts[w]
    print(w, dict(c), "sum", sum(c.values()))
