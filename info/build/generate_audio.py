#!/usr/bin/env python3
"""Pre-generate neural MP3s for every explanation and scenario walkthrough."""
import asyncio
import json
import re
import subprocess
import sys
from pathlib import Path

import edge_tts

sys.path.insert(0, str(Path(__file__).resolve().parent))
from speech import tutor_script, walk_script

ROOT = Path(__file__).resolve().parents[1]
BANK = ROOT / "js" / "bank.js"
SCENARIOS = ROOT / "js" / "scenarios.js"
OUT = ROOT / "audio"
VOICE = "en-US-AndrewMultilingualNeural"
RATE = "+5%"
CONCURRENCY = 16

def load_questions():
    text = BANK.read_text(encoding="utf-8")
    payload = re.search(r"INFO_QUESTIONS = (\[.*\]);", text, re.S).group(1)
    return json.loads(payload)

def load_walks():
    code = r'''
const fs = require("fs");
const vm = require("vm");
const context = vm.createContext({ console });
vm.runInContext(fs.readFileSync(%s, "utf8"), context);
const rows = [];
context.INFOScenarios.WEEKS.forEach(function (week) {
  week.scenes.forEach(function (scene, i) {
    rows.push({ id: "walk-" + week.week + "-" + i, name: scene.name, steps: scene.steps });
  });
});
process.stdout.write(JSON.stringify(rows));
''' % json.dumps(str(SCENARIOS))
    raw = subprocess.check_output(["node", "-e", code], text=True)
    return json.loads(raw)

def jobs():
    items = []
    for q in load_questions():
        items.append((q["id"], tutor_script(q)))
    for scene in load_walks():
        items.append((scene["id"], walk_script(scene["name"], scene["steps"])))
    return items

def encode(src, dest):
    subprocess.check_call(
        ["ffmpeg", "-y", "-i", str(src), "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "48k", str(dest)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

async def synth(text, dest):
    tmp = dest.with_suffix(".raw.mp3")
    last = None
    for _ in range(4):
        try:
            comm = edge_tts.Communicate(text, VOICE, rate=RATE)
            await comm.save(str(tmp))
            encode(tmp, dest)
            tmp.unlink(missing_ok=True)
            if dest.stat().st_size < 1500:
                raise RuntimeError("tiny mp3")
            return
        except Exception as exc:
            last = exc
            await asyncio.sleep(1.5)
        finally:
            if tmp.exists():
                tmp.unlink(missing_ok=True)
    raise RuntimeError(str(last))

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    pending = []
    for name, text in jobs():
        dest = OUT / (name + ".mp3")
        if dest.exists() and dest.stat().st_size >= 1500:
            continue
        if not text.strip():
            raise SystemExit("empty script " + name)
        pending.append((name, text, dest))
    print("pending", len(pending), "voice", VOICE, flush=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    done = 0
    failed = []

    async def one(name, text, dest):
        nonlocal done
        async with sem:
            try:
                await synth(text, dest)
            except Exception as exc:
                failed.append((name, str(exc)))
                print("FAIL", name, exc, flush=True)
                return
            done += 1
            if done % 25 == 0 or done == len(pending):
                print("done", done, "/", len(pending), flush=True)

    await asyncio.gather(*(one(n, t, d) for n, t, d in pending))
    if failed:
        raise SystemExit("failed " + str(len(failed)))
    total = sum(p.stat().st_size for p in OUT.glob("*.mp3"))
    count = len(list(OUT.glob("*.mp3")))
    print("files", count, "bytes", total, "mb", round(total / 1024 / 1024, 1), flush=True)

if __name__ == "__main__":
    asyncio.run(main())
