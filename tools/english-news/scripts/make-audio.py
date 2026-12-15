#!/usr/bin/env python3
"""產生時事英文主播台的預錄語音（只能在 Mac 上跑，用內建 say 的 Samantha 語音，需要 node）。

用法（在 tools/english-news/ 下）：python3 scripts/make-audio.py
- 開場 audio/intro.m4a、結尾 audio/outro.m4a
- 每則新聞每句 audio/<id>-<n>.m4a（n 從 1 開始）、每個單字 audio/w-<單字>.m4a
- 已存在的檔案會跳過；改了句子要先刪掉對應音檔。整批換新聞時，舊的 <id>-*.m4a 可以刪掉
"""
import json, os, re, subprocess, tempfile

os.chdir(os.path.join(os.path.dirname(__file__), ".."))
data = json.loads(subprocess.run(["node", "-e",
    "eval(require('fs').readFileSync('news.js','utf8').replace(/^const /gm,'var '));"
    "console.log(JSON.stringify({INTRO,OUTRO,STORIES}))"], capture_output=True, text=True, check=True).stdout)
jobs = [("audio/intro.m4a", data["INTRO"]["en"], 160), ("audio/outro.m4a", data["OUTRO"]["en"], 160)]
for s in data["STORIES"]:
    for i, x in enumerate(s["sents"], 1):
        jobs.append((f"audio/{s['id']}-{i}.m4a", x["en"], 160))
    for w in s["words"]:
        jobs.append((f"audio/w-{re.sub(r'[^a-z0-9]+', '-', w['w'].lower())}.m4a", w["w"], 150))
os.makedirs("audio", exist_ok=True)
tmp = tempfile.mkdtemp(); made = 0
for out, text, rate in jobs:
    if os.path.exists(out):
        continue
    subprocess.run(["say", "-v", "Samantha", "-r", str(rate), "-o", f"{tmp}/x.aiff", text], check=True)
    subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", "-c", "1", f"{tmp}/x.aiff", out], check=True)
    made += 1
print(f"共 {len(jobs)} 段，新錄 {made} 個音檔")
