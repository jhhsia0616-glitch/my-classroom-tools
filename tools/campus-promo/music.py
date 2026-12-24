"""泰山高中宣傳動畫配樂（程式合成，無第三方錄音）：C 大調 120 BPM，輕快的木琴＋撥弦＋拍手，
每 3 秒（6 拍）換一景，轉場有咻聲、角色登場有「啵」聲，結尾校徽拼好時一記和弦＋鐘聲。輸出 out/score.wav。
用法：~/.local-venvs/cinetic/bin/python music.py
"""
import os, wave
import numpy as np
from scipy.signal import lfilter, butter

HERE = os.path.dirname(os.path.abspath(__file__))
SR, BEAT = 48000, .5
LEN = 30.3
N = int(SR * LEN)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(5)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(d * SR)) / SR

def add(t0, sig, gain=1., pan=0.):
    s = int(t0 * SR)
    if s >= N or s < 0: return
    sig = sig[: N - s]
    L[s:s + len(sig)] += sig * gain * np.cos((pan + 1) * np.pi / 4)
    R[s:s + len(sig)] += sig * gain * np.sin((pan + 1) * np.pi / 4)

def filt(x, f, kind="low", order=2):
    bb, aa = butter(order, min(.99, f / (SR / 2)), kind); return lfilter(bb, aa, x)

# ---------- 樂器 ----------
def marimba(m, d=.6):
    t = tt(d); f = mtof(m)
    return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t / .03)) * np.exp(-t / .18) * np.minimum(1, t / .002) * .5
def pluck(m, d=.5):
    t = tt(d); f = mtof(m); s = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.3 for k in range(1, 6))
    return s * np.exp(-t / .12) * np.minimum(1, t / .003) * .3
def bass(m, d=.45):
    t = tt(d); f = mtof(m)
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t / .25) * np.minimum(1, t / .005) * np.minimum(1, (d - t) / .03).clip(0) * .55
def kick(): t = tt(.3); return np.sin(2 * np.pi * (50 + 110 * np.exp(-t / .025)) * t) * np.exp(-t / .11) * .9
def clap():
    t = tt(.2); n = rng.standard_normal(len(t)); e = sum(np.exp(-np.maximum(0, t - k * .011) / .012) * (t >= k * .011) for k in range(3))
    return filt(n, 1200, "high") * (e + np.exp(-t / .06) * .6) * .25
def shaker(): t = tt(.06); return filt(rng.standard_normal(len(t)), 6000, "high") * np.sin(np.pi * t / .06) ** 2 * .18
def pop(m=84):  # 啵！
    t = tt(.16); f = mtof(m) * (1 + 1.2 * np.exp(-t / .02))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .045) * .5
def whoosh(d=.5): t = tt(d); u = t / d; return filt(rng.standard_normal(len(t)), 1800) * np.sin(np.pi * u) ** 2 * .9
def swish_up(d=.6):
    t = tt(d); u = t / d; return filt(rng.standard_normal(len(t)), 2500, "high") * u ** 2 * (1 - u) * 4 * .5
def chime(m, d=2.5): t = tt(d); return sum(np.sin(2 * np.pi * mtof(m) * r * t) * np.exp(-t / (1.4 / r)) * a for r, a in ((1, 1), (2.76, .35), (5.4, .12))) * np.minimum(1, t / .002) * .28
def pad(ms, d):
    t = tt(d); s = sum(np.sin(2 * np.pi * mtof(m + det) * t + rng.random() * 6) for m in ms for det in (-.06, .06))
    return s * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .6).clip(0) / (2 * len(ms))
def tick(): t = tt(.03); return filt(rng.standard_normal(len(t)), 3000, "high") * np.exp(-t / .006) * .3
def thump(): t = tt(.25); return np.sin(2 * np.pi * (90 + 60 * np.exp(-t / .02)) * t) * np.exp(-t / .07) * .6

# ---------- 編曲：每景 6 拍 ----------
# 和弦根音（MIDI）與三和弦：C G Am F C G Am F Dm-G C
CH = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69]), (48, [60, 64, 67]),
      (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69]), (38, [62, 65, 69]), (48, [60, 64, 67, 72])]
MEL = [  # 每景一句（6 拍、八分音符格；None = 休止）
    [72, None, 76, 79, 76, None, 74, 72, 74, 76, None, None],
    [74, None, 79, 83, 81, 79, 76, None, 74, None, 71, None],
    [76, 76, 79, None, 81, 79, 76, None, 72, None, 74, None],
    [77, None, 76, 74, 72, None, 69, 72, 74, None, None, None],
    [72, 74, 76, 79, None, 84, 83, 79, 76, None, 79, None],
    [83, None, 81, 79, 81, 83, 86, None, 83, None, 79, None],
    [81, 79, 76, None, 79, 81, 84, None, 81, 79, 76, None],
    [77, 79, 81, None, 84, 81, 77, None, 79, 81, 83, None],
    [74, 77, 81, None, 79, 83, 86, None, 84, 86, 88, None],
    [84, None, None, None, None, None, None, None, None, None, None, None],
]
for sc in range(10):
    t0 = sc * 3.0; root, tri = CH[sc]
    last = sc == 9
    nb = 6 if not last else 2
    for k in range(nb):          # 低音＋鼓
        tb = t0 + k * BEAT
        add(tb, bass(root if k % 2 == 0 else root + 7), .7)
        add(tb, kick(), .55 if k % 2 == 0 else .3)
        if k % 2 == 1: add(tb, clap(), .7, pan=.1)
        for h in range(2): add(tb + h * .25, shaker(), .6 if h else .35, pan=.35)
    for k in range(nb * 2):     # 撥弦分解和弦
        if last and k > 1: break
        add(t0 + k * .25, pluck(tri[k % len(tri)] - 12 if k % 2 else tri[(k // 2) % len(tri)]), .45, pan=-.35)
    for k, m in enumerate(MEL[sc]):   # 木琴旋律
        if m: add(t0 + k * .25, marimba(m), .85, pan=.15)
    if sc >= 4 and not last: add(t0, pad(tri, 3.0), .22)

# 結尾：校徽拼好的瞬間（第 10 景 1.25–1.7 秒）大和弦＋鐘聲，漸弱到 30 秒
END = 27.0 + 1.3
add(END, pad([48, 55, 60, 64, 67, 72], 2.3), .55)
add(END, bass(36, 1.6), .9); add(END, kick(), .8)
for i, m in enumerate([84, 88, 91, 96]): add(END + .02 + i * .09, chime(m, 2.2), .55, pan=-.4 + i * .27)
for i in range(4): add(27.0 + 1.75 + i * .09, marimba([72, 74, 76, 79][i], .5), .6)   # 誠正勤樸 四顆

# ---------- 音效（時間對 film.py） ----------
add(2.55, whoosh(.9), .8, pan=.6)                       # 雲掃過
add(5.0, swish_up(1.0), .7)                              # 衝進校門
add(6.0, thump(), .6)                                    # 黑暗中打開
add(6.3, pop(86), .7, pan=-.1); add(6.5, pop(91), .7, pan=.3)   # 兩位導覽角色彈出來
add(7.75, pop(96), .4, pan=.2)                           # 指標牌翻轉
add(8.75, whoosh(.5), .9, pan=-.5)                       # 甩鏡頭
for k in range(5): add(12.4 + k * .2, thump(), .35)     # 玻璃樓層一層層落下
for k in range(10): add(13.4 + k * .08, tick(), .5, pan=rng.uniform(-.6, .6))   # 書本翻飛
add(14.9, chime(91, .6), .3)
for k in range(12): add(15.0 + k * .25, tick(), .35, pan=-.5)   # 齒輪
add(15.6, whoosh(.4), .5, pan=.7); add(16.1, pop(88), .45, pan=.6)
add(15.5, swish_up(2.0), .35)                            # 火箭
add(20.8, whoosh(.4), .7)                                # 甩到操場
for k in range(4): add(21.0 + k * 1.25 + .62, thump(), .35)   # 籃球彈跳
add(23.85, whoosh(.3), .5)
for i, a in enumerate([24.15, 24.75, 25.35]): add(a + .2, thump(), .5); add(a + .4, tick(), .4)   # 立方體翻滾落地
add(25.95, swish_up(.6), .5)                             # 翻到校徽
add(26.8, whoosh(.4), .6)
for k in range(14): add(27.05 + k * .06, tick(), .3, pan=rng.uniform(-.8, .8))  # 小元素飛來
add(28.5, pop(84), .5, pan=-.6); add(28.55, pop(89), .5, pan=.6)                 # 角色在兩側出現

# ---------- 輸出 ----------
fade = np.ones(N); fs = int(1.0 * SR); fade[-fs:] = np.linspace(1, 0, fs) ** 1.5
L *= fade; R *= fade
peak = max(np.abs(L).max(), np.abs(R).max()); L /= peak * 1.1; R /= peak * 1.1
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
with wave.open(os.path.join(HERE, "out", "score.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.stack([L, R], 1) * 32767).astype(np.int16).tobytes())
print("out/score.wav", round(LEN, 2), "s")
