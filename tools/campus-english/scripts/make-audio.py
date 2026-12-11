#!/usr/bin/env python3
"""產生校園英文挑戰的預錄語音（只能在 Mac 上執行，用內建 say 的 Samantha 語音）。

用法（在 tools/campus-english/ 下）：python3 scripts/make-audio.py
- 讀 places.js：每個地點產生 audio/<id>-loc.m4a、<id>-intro.m4a、<id>-sit.m4a；句型產生 audio/<id>.m4a
- 已存在的檔案會跳過；改了句子要先刪掉對應音檔再重跑
"""
import os, re, subprocess, tempfile

os.chdir(os.path.join(os.path.dirname(__file__), ".."))
src = open("places.js", encoding="utf-8").read()
jobs = []
for block in re.findall(r"\{ id: \"[^\"]+\".*?\}", src, flags=re.S):
    pid = re.search(r'id: "([^"]+)"', block).group(1)
    for key in ("loc", "intro", "sit"):
        m = re.search(key + r': "([^"]+)"', block)
        if m:
            jobs.append((f"audio/{pid}-{key}.m4a", m.group(1)))
    if "PHRASES" in src[:src.find(block)] and re.search(r'\ben: "([^"]+)"', block) and not re.search(r"loc:", block):
        jobs.append((f"audio/{pid}.m4a", re.search(r'\ben: "([^"]+)"', block).group(1)))
os.makedirs("audio", exist_ok=True)
tmp = tempfile.mkdtemp(); made = 0
for out, text in jobs:
    if os.path.exists(out):
        continue
    subprocess.run(["say", "-v", "Samantha", "-r", "165", "-o", f"{tmp}/x.aiff", text], check=True)
    subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "40000", "-c", "1", f"{tmp}/x.aiff", out], check=True)
    made += 1
print(f"句子 {len(jobs)} 句，新錄 {made} 個音檔")
