"""圖資大樓穿越影片配樂（程式合成，無第三方錄音）：D 大調 120 BPM，明亮輕快。
120 BPM 一拍 0.5 秒，分鏡的轉折都落在拍點上：
0–5 林蔭道：鋼琴分解和弦＋鋪底；5 秒起加輕鼓；17 秒往上升、20.5 秒掀開三樓一記咻聲；
25.5 秒降進圖書館一串低音鈴；31.5 秒升起、33.5 秒掀開五樓；37 秒進教室一陣鈴聲閃光；
42.5 秒拉遠；46 秒收在主和弦＋鐘聲，48 秒前淡出。
用法：~/.local-venvs/cinetic/bin/python music.py → out/score.wav
"""
import os, wave
import numpy as np
from scipy.signal import lfilter, butter

HERE = os.path.dirname(os.path.abspath(__file__))
SR, BEAT, LEN = 48000, .5, 48.0
N = int(SR * LEN)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(d * SR)) / SR

def add(t0, sig, gain=1., pan=0.):
    s = int(t0 * SR)
    if s >= N or s < 0: return
    sig = sig[: N - s]
    L[s:s + len(sig)] += sig * gain * np.cos((pan + 1) * np.pi / 4)
    R[s:s + len(sig)] += sig * gain * np.sin((pan + 1) * np.pi / 4)

def filt(x, f, kind="low", order=2):
    b, a = butter(order, min(.99, f / (SR / 2)), kind); return lfilter(b, a, x)

# ---------- 樂器 ----------
def piano(m, d=1.2):
    t = tt(d); f = mtof(m)
    s = sum(np.sin(2 * np.pi * f * k * t * (1 + .0004 * k)) * np.exp(-t * (1.5 + k * .9)) / k ** 1.1 for k in range(1, 7))
    return s * np.minimum(1, t / .004) * .32
def pad(ms, d):
    t = tt(d); s = np.zeros(len(t))
    for m in ms:
        for det in (-.12, .12):
            ph = 2 * np.pi * mtof(m + det) * t
            s += np.sin(ph) + .25 * np.sin(2 * ph) + .1 * np.sin(3 * ph)
    env = np.minimum(1, t / .8) * np.minimum(1, (d - t) / .8).clip(0)
    return filt(s, 1800) * env * .05
def bass(m, d=.45):
    t = tt(d); f = mtof(m)
    return (np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t)) * np.exp(-t / .3) * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .03).clip(0) * .5
def kick(): t = tt(.3); return np.sin(2 * np.pi * (48 + 90 * np.exp(-t / .03)) * t) * np.exp(-t / .12) * .7
def hat(d=.05): t = tt(d); return filt(rng.standard_normal(len(t)), 7000, "high") * np.exp(-t / .012) * .12
def snap():
    t = tt(.15); return filt(rng.standard_normal(len(t)), 1500, "high") * np.exp(-t / .03) * .22
def bell(m, d=2.5):
    t = tt(d); f = mtof(m)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / .3) + .25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / .12)) * np.exp(-t / .9) * .2
def whoosh(d=1.4, rise=True):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t)); seg = 2400
    for i in range(0, len(t), seg):
        k = i / len(t); fc = 300 + 5000 * (k if rise else 1 - k)
        out[i:i + seg] = filt(n[i:i + seg + 0], fc, "low")[: len(out[i:i + seg])]
    return out * np.sin(np.pi * t / d) ** 2 * .3

# ---------- 和弦進行：D – A – Bm – G（每和弦 4 拍 = 2 秒）----------
D, A, Bm, G = [62, 66, 69], [61, 64, 69], [59, 62, 66], [59, 62, 67]
ROOT = {id(D): 50, id(A): 45, id(Bm): 47, id(G): 43}
PROG = [D, A, Bm, G]
bars = int(46 / 2)
for b in range(bars):
    t0 = b * 2; ch = PROG[b % 4]; r = ROOT[id(ch)]
    add(t0, pad([n - 12 for n in ch] + [ch[0]], 2.4), 1., 0)
    # 鋼琴分解和弦（八分音符）
    arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0] + 12, ch[2]]
    for i, m in enumerate(arp):
        g = .55 if t0 < 5 else .7
        add(t0 + i * BEAT / 2, piano(m + 12 * (t0 >= 36 and t0 < 44)), g, -.3 + .6 * (i % 2))
    if t0 >= 5:   # 低音＋鼓
        for k in range(4):
            add(t0 + k * BEAT, bass(r if k % 2 == 0 else r + 12), .9)
            add(t0 + k * BEAT, kick(), .8 if k % 2 == 0 else .45)
            add(t0 + k * BEAT + BEAT / 2, hat(), 1, .4)
            if k % 2 == 1: add(t0 + k * BEAT, snap(), 1, -.1)
    if 11 <= t0 < 17 or 22 <= t0 < 30 or 36 <= t0 < 44:   # 副旋律：木琴般高音
        mel = [ch[2] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24]
        for k, m in enumerate(mel): add(t0 + k * BEAT, bell(m, 1.0), .5, .35)

# ---------- 轉折音效 ----------
for i in range(16): add(17 + i * .22, hat(.04), .6 + i * .05, -.5 + i / 16)     # 17–20.5 往上升
add(19.2, whoosh(1.4, True), 1.2)                                               # 掀開三樓
add(20.5, bell(86, 3), .8, .3); add(20.5, bell(81, 3), .6, -.3)
for i, m in enumerate([74, 78, 81, 86]): add(25.5 + i * .12, bell(m, 1.8), .4, .3 - i * .2)   # 降進圖書館
add(31.4, whoosh(1.3, True), 1.0)                                              # 升起往五樓
add(33.5, bell(86, 3), .7, .3); add(33.5, bell(81, 3), .5, -.3)
for i, m in enumerate([86, 90, 93, 98, 93, 98]): add(37 + i * .08, bell(m, 1.5), .45, -.4 + i * .16)   # 進教室的鈴聲閃光
add(42.6, whoosh(1.2, False), .9)                                              # 拉遠
# 結尾：46 秒主和弦＋鐘聲
for m in [38, 50, 62, 66, 69, 74]: add(46, piano(m, 2.0), .8)
add(46, pad([50, 57, 62, 66], 2.0), 1.2); add(46, bell(86, 2.0), .7); add(46, kick(), .9)

# ---------- 混音輸出 ----------
fade = np.ones(N); fs = int(1.2 * SR); fade[-fs:] = np.linspace(1, 0, fs) ** 2
mix = np.stack([L, R]) * fade
mix = mix / np.max(np.abs(mix)) * .85
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
with wave.open(os.path.join(HERE, "out", "score.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype("<i2").tobytes())
print("out/score.wav", LEN, "s")
