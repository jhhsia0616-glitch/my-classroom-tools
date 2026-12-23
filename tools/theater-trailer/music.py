"""程式合成配樂與音效（無第三方錄音、無版權問題），和 film.py 用同一張拍表（120 BPM）。
輸出 out/score.wav（立體聲 48 kHz）。用法：~/.local-venvs/cinetic/bin/python music.py
"""
import os, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
BEAT = .5                      # 秒
LEN = 35 * BEAT + 36 / 60 + .2 # 和影片一樣長再多一點尾音
N = int(SR * LEN)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(3)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)

def add(t0, sig, gain=1., pan=0.):
    s = int(t0 * SR)
    if s >= N: return
    sig = sig[: N - s]
    L[s:s + len(sig)] += sig * gain * np.cos((pan + 1) * np.pi / 4)
    R[s:s + len(sig)] += sig * gain * np.sin((pan + 1) * np.pi / 4)

def tt(d): return np.arange(int(d * SR)) / SR
def env(t, a, d): return np.minimum(1, t / a) * np.exp(-t / d)
def lp(x, a):
    y = np.empty_like(x); acc = 0.
    for i, v in enumerate(x):
        acc += a * (v - acc); y[i] = acc
    return y

# ---------- 樂器 ----------
def kick(): t = tt(.45); return np.sin(2 * np.pi * (48 + 110 * np.exp(-t / .035)) * t) * env(t, .002, .16)
def snare():
    t = tt(.3); n = rng.standard_normal(len(t))
    return (n - lp(n, .25)) * env(t, .001, .07) * .7 + np.sin(2 * np.pi * 190 * t) * env(t, .001, .05) * .5
def hat(open_=False):
    t = tt(.25 if open_ else .06); n = rng.standard_normal(len(t))
    return (n - lp(n, .6)) * env(t, .001, .08 if open_ else .015) * .5
def bass(m, d):
    t = tt(d); f = mtof(m)
    s = np.sign(np.sin(2 * np.pi * f * t)) * .4 + np.sin(2 * np.pi * f * t)
    return lp(s, .06) * env(t, .005, d * .9)
def pluck(m, d=.3):
    t = tt(d); f = mtof(m)
    s = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3))
    return s * env(t, .002, .12) * .5
def pad(ms, d):
    t = tt(d); s = np.zeros(len(t))
    for m in ms:
        for det in (-.08, .08):
            s += np.sin(2 * np.pi * mtof(m + det) * t + rng.random() * 6)
    a = np.minimum(1, t / .25) * np.minimum(1, (d - t) / .3).clip(0)
    return s * a / (len(ms) * 2)
def whoosh(d, up=True):
    t = tt(d); n = rng.standard_normal(len(t)); u = t / d
    shape = np.sin(np.pi * u) ** 2 if not up else u ** 2
    y = np.empty_like(n); acc = 0.
    cut = .02 + .35 * (u if up else 1 - u)
    for i, v in enumerate(n):
        acc += cut[i] * (v - acc); y[i] = acc
    return y * shape * 1.6
def boom(): t = tt(1.6); return np.sin(2 * np.pi * (38 + 50 * np.exp(-t / .1)) * t) * env(t, .003, .55)
def tick(): t = tt(.05); return np.sin(2 * np.pi * 2400 * t) * env(t, .0005, .008) + rng.standard_normal(len(t)) * env(t, .0005, .004) * .3
def glitch():
    t = tt(.18); return np.sign(np.sin(2 * np.pi * 330 * t)) * (np.floor(t * 60) % 2) * env(t, .001, .07) * .35
def chime(ms):
    t = tt(2.6); return sum(np.sin(2 * np.pi * mtof(m) * t) * np.exp(-t / (1.1 - k * .15)) for k, m in enumerate(ms)) * np.minimum(1, t / .004) * .22

# 和弦：Am F C G（每 4 拍一個）
CH = [([57, 60, 64], 45), ([53, 57, 60], 41), ([48, 52, 55], 36), ([55, 59, 62], 43)]
b = lambda x: x * BEAT

# 0–4 拍：只有琶音和漸強的 hi-hat（開場在動作中）
for k in range(16):
    add(b(k * .25), pluck([69, 72, 76, 72][k % 4], .25), .55, pan=-.3 + .6 * (k % 2))
for k in range(8):
    add(b(k * .5), hat(), .25 + .05 * k)
add(b(2.2), whoosh(b(1.8)), .5)                 # 裂縫前的準備聲
# 4–12 拍：主律動
def groove(b0, b1, kicks=True, snares=True):
    for beat in np.arange(b0, b1, .5):
        add(b(beat), hat(open_=(beat % 2 == 1.5)), .3, pan=.25)
    for beat in range(int(b0), int(b1)):
        if kicks: add(b(beat), kick(), .9)
        if snares and beat % 2 == 1: add(b(beat), snare(), .5, pan=-.1)
for bar in range(4, 12, 4):
    ms, bm = CH[(bar // 4 - 1) % 4]
    add(b(bar), pad(ms, b(4)), .35)
    for k in range(8): add(b(bar + k * .5), bass(bm, b(.45)), .45)
    for k in range(16): add(b(bar + k * .25), pluck(ms[k % 3] + 12, .2), .3, pan=.4 - .8 * (k % 2))
groove(4, 12)
add(b(4.4), boom(), .55)                        # 打開進入第一部短片
add(b(6.5 + .6 * 7 / 17), glitch(), .5, pan=.3)  # 解析度切換
add(b(8), whoosh(b(.6), up=False), .55, pan=-.4) # 色帶交換
add(b(10), snare(), .5); add(b(11), snare(), .5)  # 日語硬切
# 12–19 拍：影片牆，抽掉大鼓，留琶音
add(b(12), whoosh(b(1), up=False), .6)
add(b(13), boom(), .5)
for bar, (ms, bm) in zip((13, 17), (CH[2], CH[3])):
    add(b(bar), pad(ms, b(4)), .4)
    for k in range(16): add(b(bar + k * .25), pluck(ms[k % 3] + 12, .25), .35, pan=.4 - .8 * (k % 2))
    for k in range(4): add(b(bar + k), bass(bm, b(.9)), .35)
for beat in np.arange(13, 19, .5): add(b(beat), hat(), .18)
# 19–20：衝進格子
add(b(18.6), whoosh(b(1.4)), .7)
add(b(20), boom(), .6); add(b(20), kick(), .9)
# 20–24：律動回來
add(b(20), pad(CH[0][0], b(4)), .35)
for k in range(8): add(b(20 + k * .5), bass(CH[0][1], b(.45)), .45)
groove(20.5, 24)
# 24–28：快速換片，每半拍一個 tick＋雙倍 hi-hat
add(b(24), pad(CH[1][0], b(4)), .35)
for k in range(8):
    add(b(24 + k * .5), tick(), .55, pan=-.5 + k / 7)
    add(b(24 + k * .5), bass(CH[1][1] + (12 if k % 2 else 0), b(.45)), .45)
for beat in np.arange(24, 28, .25): add(b(beat), hat(), .25, pan=.3)
for beat in range(24, 28): add(b(beat), kick(), .85)
# 28–30：停在 eyes on me，只留長音，製造期待
add(b(28), pad([55, 59, 62, 67], b(2.5)), .45)
add(b(28.5), whoosh(b(2)), .65)
# 30.5：片名落下
add(b(30.5), boom(), .8); add(b(30.5), kick(), 1.)
add(b(30.5), pad([57, 60, 64, 69], b(6)), .4)
add(b(30.5), chime([81, 84, 88, 93]), .7)
add(b(30.5), bass(33, b(5)), .5)

mix = np.stack([L, R], 1)
mix /= np.abs(mix).max() * 1.12
fade = int(SR * 1.4); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
with wave.open(os.path.join(HERE, "out", "score.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("out/score.wav", round(LEN, 2), "s")
