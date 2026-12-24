"""泰山高中宣傳動畫：風格樣張（描邊手繪風）。
用法：~/.local-venvs/cinetic/bin/python style.py → out/style-gate.png、out/style-logo.png
畫面全部用程式畫（Skia），照片只當參考（tools/parallax-header/layers 的校門照片）。"""
import math, os, random
import numpy as np, skia

W, H = 1920, 1080
OUT = os.path.join(os.path.dirname(__file__), "out"); os.makedirs(OUT, exist_ok=True)
INK = skia.Color(38, 34, 40)

def hexc(h, a=255):
    h = h.lstrip("#"); return skia.Color(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)

def wob(pts, closed=True, amp=1.8, step=34, seed=0):
    """把多邊形每條邊切細、加一點抖動，看起來像手畫的線"""
    rnd = random.Random(seed); p = skia.Path(); out = []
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

def paint(color, stroke=0, alpha=255):
    pt = skia.Paint(AntiAlias=True, Color=color)
    if stroke:
        pt.setStyle(skia.Paint.kStroke_Style); pt.setStrokeWidth(stroke)
        pt.setStrokeJoin(skia.Paint.kRound_Join); pt.setStrokeCap(skia.Paint.kRound_Cap)
    return pt

def shape(c, pts, fill, lw=4.5, off=(7, 5), seed=0, closed=True, line=True):
    """填色稍微錯開描邊（印刷套色偏移感），再描黑線"""
    if fill is not None:
        c.save(); c.translate(*off); c.drawPath(wob(pts, closed, 0, 999), paint(fill)); c.restore()
    if line: c.drawPath(wob(pts, closed, seed=seed), paint(INK, lw))

def rect(x, y, w, h): return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]

def font(fam, size, wt=700):
    return skia.Font(skia.Typeface.MakeFromName(fam, skia.FontStyle(wt, 5, skia.FontStyle.kUpright_Slant)), size)

def text(c, s, x, y, f, color, center=True):
    w = f.measureText(s); c.drawString(s, x - (w / 2 if center else 0), y, f, paint(color))

def cloud(c, x, y, s, seed):
    bumps = [(-1.5, .25, .55), (-.7, -.15, .8), (.25, -.35, .95), (1.15, -.05, .75), (1.8, .3, .5)]
    for dx, dy, r in bumps:
        c.drawCircle(x + dx * s, y + dy * s, r * s + 2, paint(INK, 7))
    c.drawRect(skia.Rect(x - 1.9 * s, y, x + 2.2 * s, y + .62 * s), paint(INK, 7))
    for dx, dy, r in bumps:
        c.drawCircle(x + dx * s, y + dy * s, r * s, paint(hexc("FFFFFF")))
    c.drawRect(skia.Rect(x - 1.9 * s, y, x + 2.2 * s, y + .62 * s - 3), paint(hexc("FFFFFF")))

def tree(c, x, y, s, seed, col="86C383"):
    c.drawPath(wob([(x - 6, y), (x + 6, y), (x + 4, y - s * .9), (x - 4, y - s * .9)], seed=seed), paint(hexc("8A6A4E")))
    shape(c, [(x - 6, y), (x + 6, y), (x + 4, y - s * .9), (x - 4, y - s * .9)], None, lw=3.5, seed=seed)
    pts = []
    for i in range(18):
        a = math.pi * 2 * i / 18; r = s * (1 + .12 * math.sin(i * 2.3 + seed))
        pts.append((x + math.cos(a) * r * .8, y - s * 1.35 + math.sin(a) * r * .62))
    shape(c, pts, hexc(col), lw=3.5, off=(6, 5), seed=seed)

def emblem(c, cx, cy, r):
    """校徽暫代圖（紅圈＋山＋泰高中），之後換學校正式檔"""
    pts = [(cx + math.cos(a) * r, cy + math.sin(a) * r) for a in np.linspace(0, math.tau, 40, endpoint=False)]
    shape(c, pts, hexc("FFFFFF"), lw=4, off=(4, 3), seed=9)
    c.drawCircle(cx, cy, r - 7, paint(hexc("D2453B"), 5))
    shape(c, [(cx - r * .45, cy + r * .45), (cx, cy - r * .15), (cx + r * .45, cy + r * .45)], hexc("2F4E8C"), lw=3, off=(2, 2), seed=10)
    f = font("Kaiti TC", r * .5, 800)
    text(c, "泰", cx, cy - r * .2, f, hexc("D2453B")); text(c, "中", cx - r * .55, cy + r * .2, f, hexc("D2453B")); text(c, "高", cx + r * .55, cy + r * .2, f, hexc("D2453B"))

def new_canvas(bg):
    arr = np.zeros((H, W, 4), np.uint8); surf = skia.Surface(arr); c = surf.getCanvas(); c.clear(bg); return arr, surf, c

# ---------- 樣張 1：校門與鐘塔 ----------
def gate():
    arr, surf, c = new_canvas(hexc("CFE7F0"))
    # 天空漸層＋雲
    sky = skia.Paint(Shader=skia.GradientShader.MakeLinear([(0, 0), (0, 700)], [hexc("A9D6EA"), hexc("E8F4F0")]))
    c.drawRect(skia.Rect(0, 0, W, H), sky)
    cloud(c, 330, 210, 60, 1); cloud(c, 860, 140, 38, 2); cloud(c, 1700, 260, 46, 3)
    # 遠山（右後方的泰山）
    shape(c, [(1380, 720), (1560, 520), (1700, 450), (1790, 400), (1880, 430), (1960, 470), (1960, 760)], hexc("8FC48A"), seed=4)
    shape(c, [(1500, 740), (1640, 600), (1760, 560), (1960, 600), (1960, 780)], hexc("6FAF73"), seed=5)
    # 後棟校舍
    shape(c, rect(640, 640, 640, 150), hexc("EFE6D6"), seed=6)
    for i in range(6): shape(c, rect(680 + i * 98, 680, 64, 38), hexc("9DB7CC"), lw=3, off=(3, 3), seed=20 + i)
    # 左側大樓
    shape(c, [(-20, 520), (60, 520), (900, 600), (900, 930), (-20, 930)], hexc("F2F3F1"), seed=7)
    for row in range(3):
        for i in range(7):
            x = 120 + i * 112; y = 640 + row * 92 + i * 6
            shape(c, rect(x, y, 70, 46), hexc("A7C3D6") if (i + row) % 3 else hexc("F6D77A"), lw=3, off=(3, 3), seed=40 + row * 9 + i)
    # 鐘塔（上窄下寬）
    tx0, tx1, bx0, bx1, ty, by = 1290, 1590, 1230, 1620, 110, 790
    shape(c, [(tx0, ty), (tx1, ty), (bx1, by), (bx0, by)], hexc("DCCDB3"), lw=5, seed=11)
    rnd = random.Random(3)
    for k in range(18):  # 石材條紋
        y = ty + 40 + k * 36; t = (y - ty) / (by - ty)
        xl = tx0 + (bx0 - tx0) * t; xr = tx1 + (bx1 - tx1) * t
        for side in (0, 1):
            x = xl + 8 if side == 0 else xr - 62
            c.drawPath(wob(rect(x + rnd.uniform(-4, 4), y, 54, 14), amp=1.2, seed=k * 2 + side), paint(hexc("B9A483")))
    for k in range(5):
        for x0 in (1300, 1515):
            shape(c, rect(x0, 128 + k * 16, 70, 8), hexc("F4EFE6"), lw=2.5, off=(2, 2), seed=300 + k + x0)
    # 中央白色牌面＋直式校名
    shape(c, [(1345, 120), (1500, 120), (1505, 780), (1340, 780)], hexc("FBF7EE"), lw=4, seed=12)
    emblem(c, 1422, 190, 52)
    f = font("Kaiti TC", 60, 800)
    for i, ch in enumerate("新北市立泰山高級中學"):
        text(c, ch, 1422, 300 + i * 50, font("Kaiti TC", 46, 800), hexc("8C5A1E"))
    shape(c, [(-20, 1000), (1960, 980), (1960, 1100), (-20, 1100)], hexc("CFCBC4"), seed=17)
    # 警衛室＋屋簷英文
    shape(c, rect(930, 860, 820, 140), hexc("E4B49E"), seed=13)
    shape(c, rect(1100, 880, 90, 120), hexc("3A3840"), lw=3.5, off=(3, 3), seed=18)
    shape(c, rect(1210, 885, 280, 85), hexc("BFE0EC"), lw=3.5, off=(4, 3), seed=14)
    shape(c, rect(1520, 870, 66, 200), hexc("E66A3E"), lw=3.5, off=(4, 3), seed=15)
    for i, ch in enumerate("新北市立泰山高級中學"):
        text(c, ch, 1553, 905 + i * 15.5, font("Kaiti TC", 14, 800), hexc("FFF3D6"))
    shape(c, [(780, 790), (1780, 790), (1830, 850), (820, 860)], hexc("5C606C"), lw=5, seed=16)
    text(c, "NEW TAIPEI MUNICIPAL TAISHAN SENIOR HIGH SCHOOL", 1300, 838, font("Avenir Next Condensed", 34, 700), hexc("F2C75C"))
    # 黑色柵欄大門、樹
    for i in range(9):
        x = 40 + i * 92; shape(c, rect(x, 880, 14, 200), hexc("2E2C33"), lw=3, off=(2, 2), seed=60 + i)
    for y in (920, 990, 1050):
        shape(c, rect(30, y, 820, 12), hexc("2E2C33"), lw=3, off=(2, 2), seed=y)
    tree(c, 740, 960, 120, 21); tree(c, 560, 990, 90, 22, "9BCF8C"); tree(c, 1860, 980, 110, 23, "72B26E"); tree(c, 70, 900, 80, 24, "6FA96B")
    # 粉彩點綴：飄落的花瓣
    rnd = random.Random(8)
    for k in range(26):
        x, y = rnd.uniform(0, W), rnd.uniform(0, 760); r = rnd.uniform(5, 9)
        shape(c, [(x, y - r), (x + r * .8, y), (x, y + r), (x - r * .8, y)], hexc(rnd.choice(["F4A7B9", "F8D27A", "9ED6E8"])), lw=2, off=(2, 2), seed=100 + k)
    surf.makeImageSnapshot().save(os.path.join(OUT, "style-gate.png"), skia.kPNG)

# ---------- 樣張 2：小元素拼成校名（結尾概念） ----------
def icon(c, kind, x, y, s, rot, seed, col):
    c.save(); c.translate(x, y); c.rotate(rot)
    if kind == 0:   # 小校舍
        shape(c, [(-s, s * .2), (0, -s * .7), (s, s * .2), (s, s), (-s, s)], hexc(col), lw=2.5, off=(2, 2), seed=seed)
        shape(c, rect(-s * .3, s * .35, s * .6, s * .65), hexc("FFFFFF"), lw=2, off=(1, 1), seed=seed + 1)
    elif kind == 1:  # 書本
        shape(c, rect(-s, -s * .7, s * 2, s * 1.4), hexc(col), lw=2.5, off=(2, 2), seed=seed)
        c.drawLine(0, -s * .7, 0, s * .7, paint(INK, 2.5))
    elif kind == 2:  # 齒輪
        pts = []
        for i in range(16):
            r = s if i % 2 == 0 else s * .72; a = math.tau * i / 16
            pts.append((math.cos(a) * r, math.sin(a) * r))
        shape(c, pts, hexc(col), lw=2.5, off=(2, 2), seed=seed); c.drawCircle(0, 0, s * .28, paint(INK, 2.5))
    else:            # 葉子
        shape(c, [(0, -s), (s * .7, 0), (0, s), (-s * .7, 0)], hexc(col), lw=2.5, off=(2, 2), seed=seed)
        c.drawLine(0, -s, 0, s, paint(INK, 2))
    c.restore()

def logo():
    arr, surf, c = new_canvas(hexc("FBF6EC"))
    # 用字形當遮罩：「泰山」
    marr = np.zeros((H, W, 4), np.uint8); ms = skia.Surface(marr); mc = ms.getCanvas(); mc.clear(skia.ColorTRANSPARENT)
    f = font("PingFang TC", 520, 900)
    s = "泰山"; mc.drawString(s, W / 2 - f.measureText(s) / 2, 620, f, paint(skia.ColorWHITE))
    mask = marr[..., 3] > 128
    cols = ["F4A7B9", "F8D27A", "9ED6E8", "A9D49A", "F2B48C", "C9B6E8"]
    rnd = random.Random(5); cell = 20
    for gy in range(0, H, cell):
        for gx in range(0, W, cell):
            cx, cy = gx + cell / 2, gy + cell / 2
            if mask[int(cy), int(cx)]:
                icon(c, rnd.randrange(4), cx, cy, cell * .46, rnd.uniform(-8, 8), gx * 7 + gy, rnd.choice(cols))
    # 還在飛過來的元素＋速度線（右上方飛入）
    for k in range(55):
        x, y = rnd.uniform(1450, 1960), rnd.uniform(-20, 260)
        sz = rnd.uniform(10, 22)
        c.drawLine(x + sz * 1.6, y - sz * 1.2, x + sz * 5, y - sz * 3.6, paint(hexc("B8B0A4"), 2.5))
        icon(c, rnd.randrange(4), x, y, sz, rnd.uniform(-40, 40), 900 + k, rnd.choice(cols))
    emblem(c, W / 2, 735, 56)
    text(c, "新北市立泰山高級中學", W / 2, 875, font("PingFang TC", 64, 600), INK)
    text(c, "NEW TAIPEI MUNICIPAL TAISHAN SENIOR HIGH SCHOOL", W / 2, 930, font("Avenir Next", 28, 600), hexc("6E6A66"))
    surf.makeImageSnapshot().save(os.path.join(OUT, "style-logo.png"), skia.kPNG)

gate(); logo(); print("ok")
