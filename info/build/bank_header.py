# Shared builders. Week files call M, O, and P.
QUESTIONS = []
CARDS = []
SHEETS = []

def M(week, topic, prompt, options, answer, rule, why, source, example="", diagram="", pair=""):
    if answer not in options or len(options) != 4 or len(set(options)) != 4:
        raise SystemExit("Bad MCQ: " + prompt[:80])
    QUESTIONS.append({
        "week": week, "topic": topic, "type": "mcq", "prompt": prompt,
        "options": options, "answer": answer, "rule": rule, "why": why,
        "source": source, "example": example, "diagram": diagram, "pair": pair,
        "priority": "high",
    })

def O(week, topic, prompt, items, rule, why, source, example="", diagram="", pair=""):
    if len(items) != 4 or len(set(items)) != 4:
        raise SystemExit("Bad order: " + prompt[:80])
    QUESTIONS.append({
        "week": week, "topic": topic, "type": "order", "prompt": prompt,
        "items": items, "rule": rule, "why": why, "source": source,
        "example": example, "diagram": diagram, "pair": pair,
        "priority": "high",
    })

def P(week, topic, prompt, pairs, rule, why, source, example="", diagram="", pair=""):
    if len(pairs) != 4:
        raise SystemExit("Bad match: " + prompt[:80])
    lefts = [a for a, b in pairs]
    rights = [b for a, b in pairs]
    if len(set(lefts)) != 4 or len(set(rights)) != 4:
        raise SystemExit("Duplicate match side: " + prompt[:80])
    QUESTIONS.append({
        "week": week, "topic": topic, "type": "match", "prompt": prompt,
        "pairs": pairs, "rule": rule, "why": why, "source": source,
        "example": example, "diagram": diagram, "pair": pair,
        "priority": "high",
    })

def pri(level):
    QUESTIONS[-1]["priority"] = level
    QUESTIONS[-1]["_explicit"] = True

def card(week, front, back, source):
    CARDS.append({"week": week, "front": front, "back": back, "source": source})

def sheet(week, title, blocks):
    SHEETS.append({"week": week, "title": title, "blocks": blocks})
