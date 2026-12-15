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

questions = ns["QUESTIONS"]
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
    q["id"] = f"{q['week']}-{q['type']}-{i:03d}"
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

print("TOTAL", len(questions))
for w in WEEKS:
    c = counts[w]
    print(w, "mcq", c["mcq"], "order", c["order"], "match", c["match"], "sum", sum(c.values()))
