#!/usr/bin/env python3
"""產生每日單字的預錄發音音檔（只能在 Mac 上執行，用內建 say 的 Samantha 語音）。

為什麼要預錄：瀏覽器的 Web Speech 在 Apple 裝置常挑到沙啞的 Albert 男聲，聲音品質不穩定。

用法（在 tools/gsat-countdown/ 下）：python3 scripts/make-audio.py
- 讀 words.js 的 WORDS，每個字產生 audio/<單字>.m4a：先念單字，停頓一下，再念例句
- 已經有音檔的字會跳過；加字後重跑一次即可（要重錄全部就先刪掉 audio/）
"""
import json, os, re, subprocess, tempfile

os.chdir(os.path.join(os.path.dirname(__file__), ".."))
src = open("words.js", encoding="utf-8").read()
body = src[src.index("window.WORDS"):]
arr = body[body.index("["):body.rindex("]") + 1]
arr = re.sub(r",\s*\]$", "]", arr)                     # 去掉最後一個逗號，才能當 JSON 讀
words = json.loads(arr)
os.makedirs("audio", exist_ok=True)
tmp = tempfile.mkdtemp()
made = 0
for w in words:
    out = f"audio/{w[0]}.m4a"
    if os.path.exists(out):
        continue
    text = f"{w[0]}. [[slnc 450]] {w[3].replace('*', '')}"
    aiff = f"{tmp}/x.aiff"
    subprocess.run(["say", "-v", "Samantha", "-r", "165", "-o", aiff, text], check=True)
    subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "40000", "-c", "1", aiff, out], check=True)
    made += 1
print(f"單字 {len(words)} 個，新錄 {made} 個音檔")
