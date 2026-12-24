"""泰山高中宣傳動畫的共用畫筆：描邊手繪風（抖動線條、填色錯位）、鏡頭、緩動。"""
import math, random
import numpy as np, skia

W, H, FPS = 1920, 1080, 60
INK = skia.Color(38, 34, 40)
BOIL = [0]          # 每 5 格換一次抖動種子 → 線條像手繪動畫一樣微微跳動（12 fps 的「沸騰線」）

def set_frame(n): BOIL[0] = (n // 5) * 7919

def hexc(h, a=255):
    h = h.lstrip("#"); return skia.Color(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)

def clamp(x, a=0., b=1.): return max(a, min(b, x))
def lin(t, a, b): return clamp((t - a) / (b - a)) if b != a else float(t >= b)
def ease_io(x): x = clamp(x); return x * x * (3 - 2 * x)
def ease_out(x): x = clamp(x); return 1 - (1 - x) ** 3
def ease_in(x): x = clamp(x); return x ** 3
def back_out(x, s=1.9):
    x = clamp(x) - 1; return 1 + x * x * ((s + 1) * x + s)
def mix(a, b, t): return a + (b - a) * t

def wob(pts, closed=True, amp=1.8, step=34, seed=0):
    rnd = random.Random(seed + BOIL[0]); p = skia.Path(); out = []
    n = len(pts); rng = n if closed else n - 1
    for i in range(rng):
        (x0, y0), (x1, y1) = pts[i], pts[(i + 1) % n]
        L = math.hypot(x1 - x0, y1 - y0); k = max(1, int(L / step))
        nx, ny = (-(y1 - y0) / (L or 1), (x1 - x0) / (L or 1))
        for j in range(k):
            t = j / k; d = rnd.uniform(-amp, amp) if j else 0
            out.append((x0 + (x1 - x0) * t + nx * d, y0 + (y1 - y0) * t + ny * d))
    if not closed: out.append(pts[-1])
    p.moveTo(*out[0])
    for q in out[1:]: p.lineTo(*q)
    if closed: p.close()
    return p

def paint(color, stroke=0):
    pt = skia.Paint(AntiAlias=True, Color=color)
    if stroke:
        pt.setStyle(skia.Paint.kStroke_Style); pt.setStrokeWidth(stroke)
        pt.setStrokeJoin(skia.Paint.kRound_Join); pt.setStrokeCap(skia.Paint.kRound_Cap)
    return pt

def shape(c, pts, fill, lw=4.5, off=(7, 5), seed=0, closed=True, line=True):
    if fill is not None:
        c.save(); c.translate(*off); c.drawPath(wob(pts, closed, 0, 9999), paint(fill)); c.restore()
    if line: c.drawPath(wob(pts, closed, seed=seed), paint(INK, lw))

def line(c, a, b, lw=3.5, seed=0, color=None):
    c.drawPath(wob([a, b], closed=False, seed=seed), paint(color or INK, lw))

def rect(x, y, w, h): return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
def ellipse(cx, cy, rx, ry, n=36, a0=0, a1=math.tau):
    return [(cx + math.cos(a) * rx, cy + math.sin(a) * ry) for a in np.linspace(a0, a1, n, endpoint=(a1 - a0 < math.tau - 1e-6))]

_tf = {}
def font(fam, size, wt=700):
    k = (fam, wt)
    if k not in _tf: _tf[k] = skia.Typeface.MakeFromName(fam, skia.FontStyle(wt, 5, skia.FontStyle.kUpright_Slant))
    return skia.Font(_tf[k], size)

def text(c, s, x, y, f, color, center=True):
    w = f.measureText(s); c.drawString(s, x - (w / 2 if center else 0), y, f, paint(color))

def cam(c, cx, cy, z, rot=0):
    """鏡頭：把世界座標 (cx, cy) 放在畫面中央、放大 z 倍"""
    c.translate(W / 2, H / 2); c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy)

def cloud(c, x, y, s):
    bumps = [(-1.5, .25, .55), (-.7, -.15, .8), (.25, -.35, .95), (1.15, -.05, .75), (1.8, .3, .5)]
    lw = 7
    for dx, dy, r in bumps: c.drawCircle(x + dx * s, y + dy * s, r * s + 2, paint(INK, lw))
    c.drawRect(skia.Rect(x - 1.9 * s, y, x + 2.2 * s, y + .62 * s), paint(INK, lw))
    for dx, dy, r in bumps: c.drawCircle(x + dx * s, y + dy * s, r * s, paint(hexc("FFFFFF")))
    c.drawRect(skia.Rect(x - 1.9 * s, y, x + 2.2 * s, y + .62 * s - 3), paint(hexc("FFFFFF")))

def blob(cx, cy, rx, ry, seed, n=18, j=.13):
    rnd = random.Random(seed)
    ph = [rnd.uniform(0, 6) for _ in range(3)]
    return [(cx + math.cos(a) * rx * (1 + j * math.sin(a * 3 + ph[0]) + j * .6 * math.sin(a * 5 + ph[1])),
             cy + math.sin(a) * ry * (1 + j * math.sin(a * 4 + ph[2]))) for a in np.linspace(0, math.tau, n, endpoint=False)]

def tree(c, x, y, s, seed, col="86C383", sway=0):
    shape(c, [(x - 6, y), (x + 6, y), (x + 4 + sway * .3, y - s * .9), (x - 4 + sway * .3, y - s * .9)], hexc("8A6A4E"), lw=3.5, off=(2, 2), seed=seed)
    shape(c, blob(x + sway, y - s * 1.35, s * .8, s * .62, seed), hexc(col), lw=3.5, off=(6, 5), seed=seed + 1)

def emblem(c, cx, cy, r, lw=4):
    """校徽（依學校校徽重畫）：紅外圈、藍內圈、紅色「泰高中」、藍色雙峰山"""
    shape(c, ellipse(cx, cy, r, r, 48), hexc("FFFFFF"), lw=lw, off=(3, 3), seed=901)
    c.drawCircle(cx, cy, r * .93, paint(hexc("D9342B"), r * .045))
    c.drawCircle(cx, cy, r * .84, paint(hexc("1F3FA6"), r * .03))
    m = skia.Path()
    m.moveTo(cx - r * .42, cy + r * .58); m.lineTo(cx + r * .02, cy - r * .1); m.lineTo(cx + r * .12, cy + r * .06)
    m.lineTo(cx + r * .22, cy - r * .02); m.lineTo(cx + r * .5, cy + r * .58); m.close()
    c.drawPath(m, paint(hexc("1F3FA6")))
    s2 = skia.Path(); s2.moveTo(cx - r * .3, cy + r * .5); s2.lineTo(cx + r * .02, cy + r * .0); s2.lineTo(cx + r * .1, cy + r * .12)
    c.drawPath(s2, paint(hexc("FFFFFF"), r * .03))
    red = hexc("D9342B")
    text(c, "泰", cx + r * .02, cy - r * .2, font("Kaiti TC", r * .62, 900), red)
    text(c, "中", cx - r * .52, cy + r * .2, font("Kaiti TC", r * .58, 900), red)
    text(c, "高", cx + r * .56, cy + r * .2, font("Kaiti TC", r * .58, 900), red)
