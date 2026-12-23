"""新聞台片頭配樂（程式合成，無第三方錄音）：D 小調 120 BPM，十六分音符脈動、定音鼓、銅管重擊，
最後在台標落下時轉 D 大調收尾。拍表與 film.py 相同。輸出 out/score.wav。
用法：~/.local-venvs/cinetic/bin/python music.py
"""
import os, wave
import numpy as np
from scipy.signal import lfilter, butter

HERE = os.path.dirname(os.path.abspath(__file__))
SR, BEAT = 48000, .5
LEN = 19.5 * BEAT + .3
N = int(SR * LEN)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(11)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
b = lambda x: x * BEAT
tt = lambda d: np.arange(int(d * SR)) / SR

def add(t0, sig, gain=1., pan=0.):
    s = int(t0 * SR)
    if s >= N or s < 0: return
    sig = sig[: N - s]
    L[s:s + len(sig)] += sig * gain * np.cos((pan + 1) * np.pi / 4)
    R[s:s + len(sig)] += sig * gain * np.sin((pan + 1) * np.pi / 4)

def filt(x, f, kind="low", order=2):
    bb, aa = butter(order, min(.99, f / (SR / 2)), kind); return lfilter(bb, aa, x)
def saw(f, t): return 2 * ((f * t) % 1) - 1

# ---------- 樂器 ----------
def stac(m, d=.11):  # 斷奏弦樂脈動
    t = tt(d); s = sum(saw(mtof(m) * k, t) for k in (1, 1.004))
    return filt(s, 2600) * np.minimum(1, t / .003) * np.exp(-t / .045) * .35
def brass(ms, d, bright=3000):
    t = tt(d); s = np.zeros(len(t))
    for m in ms:
        for det in (-.06, 0, .06): s += saw(mtof(m + det), t)
    env = np.minimum(1, t / .025) * (0.65 + .35 * np.exp(-t / .12)) * np.minimum(1, (d - t) / .25).clip(0)
    sweep = filt(s, bright) * .6 + filt(s, 900) * .4
    return sweep * env / (len(ms) * 3) * 1.4
def timp(m=38, d=1.4):
    t = tt(d); f = mtof(m) * (1 + .25 * np.exp(-t / .04))
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .45) + filt(rng.standard_normal(len(t)), 400) * np.exp(-t / .03) * .6) * np.minimum(1, t / .002)
def kick(): t = tt(.4); return np.sin(2 * np.pi * (46 + 120 * np.exp(-t / .03)) * t) * np.exp(-t / .14)
def snare():
    t = tt(.3); n = rng.standard_normal(len(t)); return filt(n, 1800, "high") * np.exp(-t / .08) * .7 + np.sin(2 * np.pi * 200 * t) * np.exp(-t / .04) * .4
def hat(): t = tt(.05); return filt(rng.standard_normal(len(t)), 7000, "high") * np.exp(-t / .012) * .4
def cymbal(d=2.5): t = tt(d); return filt(rng.standard_normal(len(t)), 5000, "high") * np.exp(-t / .8) * np.minimum(1, t / .003) * .45
def sub(d=2.): t = tt(d); return np.sin(2 * np.pi * (32 + 40 * np.exp(-t / .12)) * t) * np.exp(-t / .7)
def riser(d):
    t = tt(d); u = t / d; n = rng.standard_normal(len(t))
    out = np.zeros(len(t)); seg = len(t) // 24 + 1
    for k in range(24):  # 分段改變濾波頻率，做出往上掃的噪音
        a, z = k * seg, min(len(t), (k + 1) * seg)
        out[a:z] = filt(n[a:z], 300 + 9000 * (k / 24) ** 2, "high" if k > 12 else "low")
    return out * u ** 2 * .9 + np.sin(2 * np.pi * np.cumsum(200 + 1400 * u ** 2) / SR) * u ** 3 * .15
def whoosh(d): t = tt(d); u = t / d; return filt(rng.standard_normal(len(t)), 1200) * np.sin(np.pi * u) ** 2 * 1.3
def blip(m): t = tt(.18); return np.sin(2 * np.pi * mtof(m) * t) * np.exp(-t / .05) * np.minimum(1, t / .002) * .5
def bell(m, d=3.): t = tt(d); return sum(np.sin(2 * np.pi * mtof(m) * r * t) * np.exp(-t / (1.2 / r)) * a for r, a in ((1, 1), (2.76, .4), (5.4, .15))) * np.minimum(1, t / .002) * .3
def pad(ms, d):
    t = tt(d); s = sum(np.sin(2 * np.pi * mtof(m + det) * t + rng.random() * 6) for m in ms for det in (-.07, .07))
    return s * np.minimum(1, t / .4) * np.minimum(1, (d - t) / .8).clip(0) / (2 * len(ms))

# ---------- 編曲 ----------
DM = [50, 53, 57]       # D 小調
BB = [46, 50, 53]       # B♭
GM = [43, 46, 50]       # G 小調
A7 = [45, 49, 52, 55]   # A 屬七
DMAJ = [50, 54, 57, 62] # D 大調（收尾）

# 0–4.8 拍：地圖亮起——低音脈動＋定音鼓滾奏漸強
for k in range(int(4.8 * 4)):
    add(b(k * .25), stac(38 if k % 4 else 26), .55 + .02 * k, pan=-.2)
add(0, timp(38, 2.), .8)
add(0, pad(DM, b(5)), .35)
for k in range(12): add(b(2.0 + k * .2), timp(38, .5), .15 + .03 * k)
for k in range(8): add(b(1.6) + k * 5 / 60 + 46 / 60, blip(74 + [0, 3, 7, 10, 12, 7, 3, 15][k]), .35, pan=-.6 + k * .17)  # 光線抵達城市
add(b(3.2), riser(b(1.6)), .5)
add(b(4.8), whoosh(b(.6)), .7)
# 5.4 拍：字帶出現——第一個重擊
add(b(5.4), brass(DM + [62], b(1)), .9); add(b(5.4), timp(38), .9); add(b(5.4), kick(), 1.); add(b(5.4), cymbal(1.5), .5)
# 5.4–10 拍：主律動，每次換字一個銅管重音
prog = [(5.4, DM), (6.0, BB), (7.0, GM), (8.0, A7), (9.0, DM)]
for k in range(int((10 - 5.4) * 4)):
    beat = 5.4 + k * .25
    ch = [c for s, c in prog if s <= beat][-1]
    add(b(beat), stac(ch[k % len(ch)] + 12), .5, pan=.3 - .6 * (k % 2))
    add(b(beat), stac(ch[0] - 12), .4)
    add(b(beat), hat(), .35, pan=.4)
for beat in np.arange(5.5, 10, 1): add(b(beat), kick(), .85)
for beat in np.arange(6.5, 10, 1): add(b(beat), snare(), .45)
for s, ch in prog[1:4]:
    add(b(s), brass(ch + [ch[0] + 12], b(.6)), .7); add(b(s), timp(ch[0] - 12, .8), .6)
# 10–13 拍：收攏成一道光——上升音＋鼓滾奏，最後半拍留白
add(b(10), riser(b(2.6)), .8)
add(b(10), pad(A7, b(2.8)), .4)
for k in range(20): add(b(10 + k * .12), snare(), .15 + .02 * k)
for k in range(8): add(b(10 + k * .25), stac(45 + (k % 4) * 3 + 12), .45)
# 13 拍：台標落下——大調收尾
add(b(13), sub(2.5), .9); add(b(13), kick(), 1.); add(b(13), timp(38, 2.), 1.)
add(b(13), brass(DMAJ + [66], b(3.5), 3600), 1.)
add(b(13), cymbal(3.), .6)
add(b(13), pad(DMAJ, b(8)), .45)
for k, m in enumerate([86, 90, 93, 98]): add(b(13) + .2 + k * .12, bell(m), .55, pan=-.3 + k * .2)  # 台標字依序出現
add(b(13) + 36 / 60, filt(rng.standard_normal(int(SR * .7)), 6000, "high") * np.sin(np.linspace(0, np.pi, int(SR * .7))) ** 2 * .3, .6)  # 玻璃光澤掃過

mix = np.stack([L, R], 1)
mix /= np.abs(mix).max() * 1.1
fade = int(SR * 1.2); mix[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
with wave.open(os.path.join(HERE, "out", "score.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("out/score.wav", round(LEN, 2), "s")
