"""Turn an explanation into a short tutor script for neural speech."""
import re


SPELL = {
    "SDLC": "S D L C",
    "TCP": "T C P",
    "UDP": "U D P",
    "CPU": "C P U",
    "GPU": "G P U",
    "API": "A P I",
    "CSV": "C S V",
    "HTML": "H T M L",
    "CSS": "C S S",
    "SQL": "S Q L",
    "RGBA": "R G B A",
    "IDE": "I D E",
    "OOP": "O O P",
    "USB": "U S B",
    "OS": "operating system",
    "AI": "A I",
    "PR": "pull request",
    "CAD": "Canadian dollars",
}


def clean_speech(text):
    s = str(text or "")
    s = s.replace("\u2019", "'").replace("\u2018", "'")
    s = s.replace("\u201c", "").replace("\u201d", "").replace("\u2014", ", ").replace("\u2013", ", ")
    s = s.replace("\u2026", ", ").replace("\u2212", "-")
    s = s.replace("<=", " at most ").replace(">=", " at least ")
    s = s.replace("→", ", then ").replace("->", ", then ")
    s = s.replace("&", " and ")
    s = s.replace("true/false", "true or false").replace("and/or", "and or")
    s = re.sub(r"\bCAD\s+(\d+(?:\.\d+)?)", r"\1 Canadian dollars", s)
    s = re.sub(r"\b([A-Za-z]):\\+", r"\1 drive ", s)
    s = s.replace("\\", " ")
    s = s.replace("%", " percent")
    s = s.replace("~", " the home shortcut ")
    s = s.replace("#", " number ")
    s = s.replace("`", "")
    s = s.replace("/", " slash ")
    s = re.sub(r"(?<![\w.])-(\d+(?:\.\d+)?)", r"negative \1", s)
    s = re.sub(r"--([A-Za-z0-9-]+)", r"dash dash \1", s)
    s = re.sub(r"(?<!\w)-([A-Za-z])\b", r"dash \1", s)
    s = re.sub(r"\s*=\s*", " equals ", s)
    s = re.sub(r"\s*\+\s*", " plus ", s)
    s = re.sub(r"\(\)", "", s)
    s = re.sub(r"([a-z])([A-Z])", r"\1 \2", s)
    s = re.sub(r"\s+", " ", s).strip()

    def spell(match):
        word = match.group(0)
        return SPELL.get(word, word)

    s = re.sub(r"\b(" + "|".join(SPELL) + r")\b", spell, s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def _answer(q):
    kind = q.get("type")
    if kind == "mcq":
        return clean_speech(q.get("answer") or "")
    if kind == "order":
        items = q.get("correct") or q.get("items") or []
        leads = ["First", "Next", "Then", "Finally"]
        parts = []
        for i, item in enumerate(items):
            lead = leads[i] if i < len(leads) else "Then"
            parts.append(lead + ", " + clean_speech(item))
        return ". ".join(parts)
    if kind == "match":
        pairs = q.get("pairs")
        if pairs:
            return ". ".join(clean_speech(a) + " goes with " + clean_speech(b) for a, b in pairs)
        correct = q.get("correct") or {}
        return ". ".join(clean_speech(k) + " goes with " + clean_speech(v) for k, v in correct.items())
    return ""


def tutor_script(q):
    answer = _answer(q)
    why = clean_speech(q.get("why") or "")
    rule = clean_speech(q.get("rule") or "")
    example = clean_speech(q.get("example") or "")
    parts = []
    if answer:
        parts.append("The right answer is " + answer + ".")
    if why:
        parts.append(why if why.endswith((".", "!", "?")) else why + ".")
    if rule:
        parts.append("The rule is " + (rule if rule.endswith((".", "!", "?")) else rule + "."))
    if example:
        if example.lower().startswith("for example"):
            parts.append(example if example.endswith((".", "!", "?")) else example + ".")
        else:
            bit = "For example, " + example
            if not bit.endswith((".", "!", "?")):
                bit += "."
            parts.append(bit)
    return " ".join(parts)


def walk_script(name, steps):
    body = " ".join(clean_speech(step) for step in steps)
    if body and not body.endswith((".", "!", "?")):
        body += "."
    return "Let me walk through " + clean_speech(name) + ". " + body
