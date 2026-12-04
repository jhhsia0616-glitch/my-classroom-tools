#!/usr/bin/env python3
"""產生口語卡的預錄發音音檔（只能在 Mac 上執行，用內建 say 語音）。

用法（在 tools/daily-slang-card/ 下）：python3 scripts/make-audio.py
- 讀 index.html 的 PHRASES 陣列，依順序產生 audio/NN-p.m4a（片語）與 audio/NN-ex.m4a（例句）
- 英語用 Samantha、日語用 Kyoko；新增或改句子後重跑一次即可
"""
import os, re, subprocess, tempfile

os.chdir(os.path.join(os.path.dirname(__file__), ".."))
s = open("index.html", encoding="utf-8").read()
block = s[s.index("const PHRASES"):]
block = block[: block.index("];")]
lines = [l for l in block.splitlines() if l.strip().startswith("{ p:")]
os.makedirs("audio", exist_ok=True)
tmp = tempfile.mkdtemp()
for i, line in enumerate(lines):
    p = re.search(r'p: "([^"]*)"', line).group(1)
    ex = re.search(r'ex: "([^"]*)"', line).group(1)
    ja = 'lang: "ja"' in line
    voice, rate = ("Kyoko", "150") if ja else ("Samantha", "160")
    for kind, text in (("p", p), ("ex", ex)):
        aiff = f"{tmp}/{i}{kind}.aiff"
        subprocess.run(["say", "-v", voice, "-r", rate, "-o", aiff, text], check=True)
        subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", "-c", "1",
                        aiff, f"audio/{i:02d}-{kind}.m4a"], check=True)
print(f"完成：{len(lines)} 句，共 {len(lines) * 2} 個音檔")
