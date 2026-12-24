"""泰山高中 30 秒宣傳動畫（分鏡見 分鏡.md）。
用法：
  python film.py --still 秒數        → out/still.png
  python film.py --upto 秒數         → out/silent.mp4（只算到指定秒數，試片用）
  python film.py                     → 全片 out/silent.mp4
"""
import math, os, random, subprocess, sys
import numpy as np, skia
from lib import *
from characters import girl, boy

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out"); os.makedirs(OUT, exist_ok=True)
SC = [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30]   # 各景起點（秒）
TOTAL = 30.0

SKY_T, SKY_B = hexc("A9D6EA"), hexc("E8F4F0")

def sky(c, y0=0, y1=H):
    c.drawRect(skia.Rect(-4000, -4000, 8000, 8000),
               skia.Paint(Shader=skia.GradientShader.MakeLinear([(0, y0), (0, y1)], [SKY_T, SKY_B])))

def petals(c, t, n=24, seed=8, area=(0, 0, W, H), cols=("F4A7B9", "F8D27A", "9ED6E8")):
    rnd = random.Random(seed)
    x0, y0, w, h = area
    for k in range(n):
        x = x0 + (rnd.uniform(0, w) + t * rnd.uniform(-60, -20)) % w
        y = y0 + (rnd.uniform(0, h) + t * rnd.uniform(40, 90)) % h
        r = rnd.uniform(5, 9); a = t * rnd.uniform(1, 3) + k
        q = [(x + math.cos(a) * r, y + math.sin(a) * r), (x + math.cos(a + 1.57) * r * .6, y + math.sin(a + 1.57) * r * .6),
             (x - math.cos(a) * r, y - math.sin(a) * r), (x - math.cos(a + 1.57) * r * .6, y - math.sin(a + 1.57) * r * .6)]
        shape(c, q, hexc(rnd.choice(cols)), lw=2, off=(2, 2), seed=100 + k)

# ---------------- 第 1 景：雲中俯衝 → 全校俯瞰 ----------------
def campus_panorama(c):
    # 遠山（泰山）
    shape(c, [(-200, 560), (100, 470), (420, 430), (760, 360), (1000, 300), (1180, 320), (1420, 380), (1700, 430), (2120, 500), (2120, 620), (-200, 620)], hexc("8FC48A"), seed=1)
    shape(c, [(-200, 600), (300, 520), (700, 500), (1100, 470), (1500, 500), (2120, 560), (2120, 640), (-200, 640)], hexc("6FAF73"), seed=2)
    # 右側大樓
    for i, (x, w, h) in enumerate([(1640, 150, 330), (1810, 170, 380)]):
        shape(c, rect(x, 600 - h, w, h), hexc("F1ECE4"), seed=10 + i)
        for r in range(int(h / 34) - 1):
            for k in range(3):
                shape(c, rect(x + 18 + k * (w - 36) / 3, 600 - h + 22 + r * 34, 26, 16), hexc("C77C5E") if (r + k) % 2 else hexc("9DB7CC"), lw=2.2, off=(2, 2), seed=200 + i * 99 + r * 3 + k)
    # 左側校舍
    shape(c, rect(-60, 470, 560, 140), hexc("EFE6D6"), seed=20)
    for r in range(3):
        for k in range(8): shape(c, rect(-30 + k * 66, 488 + r * 38, 40, 20), hexc("9DB7CC"), lw=2.2, off=(2, 2), seed=300 + r * 9 + k)
    shape(c, rect(380, 420, 260, 190), hexc("F4F1EA"), seed=21)
    for r in range(4):
        for k in range(4): shape(c, rect(400 + k * 60, 440 + r * 40, 36, 20), hexc("F6D77A") if (r * k) % 3 == 1 else hexc("9DB7CC"), lw=2.2, off=(2, 2), seed=400 + r * 9 + k)
    # 四維堂
    shape(c, [(780, 610), (780, 470), (1010, 430), (1240, 470), (1240, 610)], hexc("FAF8F3"), lw=5, seed=30)
    c.drawCircle(1010, 470, 18, paint(INK, 3.5))
    text(c, "四 維 堂", 1010, 515, font("Kaiti TC", 30, 900), hexc("3A3F5C"))
    for k in range(6): shape(c, rect(800 + k * 72, 545, 52, 24), hexc("BFD6E4"), lw=2.2, off=(2, 2), seed=500 + k)
    for i, (x, s, col) in enumerate([(650, 70, "86C383"), (720, 90, "6FAF73"), (1300, 80, "86C383"), (1380, 60, "9BCF8C"), (1500, 85, "72B26E"), (60, 60, "86C383"), (560, 75, "9BCF8C")]):
        tree(c, x, 615, s, 600 + i * 7, col)
    # 操場（藍色跑道＋綠帶＋籃球場）
    shape(c, [(-300, 640), (2220, 640), (2220, 1200), (-300, 1200)], hexc("3C8DD6"), lw=5, seed=40)
    shape(c, [(-120, 700), (2040, 700), (2240, 1200), (-320, 1200)], hexc("3F9E7A"), lw=4, seed=41)
    shape(c, [(40, 740), (1880, 740), (2060, 1200), (-140, 1200)], hexc("4A9BE0"), lw=4, seed=42)
    for k in range(5):
        y = 650 + k * 11
        line(c, (-300, y), (2220, y), lw=2, seed=700 + k, color=hexc("E9F2FA"))
    line(c, (960, 740), (960, 1200), lw=3, seed=710, color=hexc("FFFFFF"))
    for x0 in (430, 1490):
        shape(c, [(x0 - 150, 800), (x0 + 150, 800), (x0 + 190, 960), (x0 - 190, 960)], hexc("C9574A"), lw=3, off=(3, 3), seed=720 + x0)
        c.drawOval(skia.Rect(x0 - 230, 760, x0 + 230, 1010), paint(hexc("FFFFFF"), 3))
    for x in (230, 690, 1230, 1690):
        line(c, (x, 760), (x, 690), lw=6, seed=800 + x, color=hexc("2F8FD8")); shape(c, rect(x - 26, 660, 52, 36), hexc("FFFFFF"), lw=3, off=(2, 2), seed=810 + x)

def scene1(c, t):
    p = ease_io(lin(t, 0.0, 1.8))
    cy = mix(-900, 470, p); z = mix(1.0, 1.08, ease_io(lin(t, 1.2, 3.0)))
    c.save(); cam(c, 960, cy, z); sky(c, -1600, 600)
    rnd = random.Random(3)
    for k in range(10):   # 天上的雲（較遠）
        cloud(c, rnd.uniform(-100, 2000), rnd.uniform(-1500, 100), rnd.uniform(40, 80))
    campus_panorama(c)
    c.restore()
    # 前景大雲（視差更快）
    rnd = random.Random(9)
    for k in range(6):
        x = rnd.uniform(-200, 2100); y = rnd.uniform(-1600, -200) - (cy - 560) * .0 + (560 - cy) * -.6 + 300
        yy = rnd.uniform(200, 900) + (cy + 900) * -1.4
        cloud(c, x, yy, rnd.uniform(110, 170))

# ---------------- 第 2 景：校門鐘塔 ----------------
def gate_world(c, t):
    sky(c, 0, 700)
    cloud(c, 330 + t * 8, 210, 60); cloud(c, 860 + t * 5, 140, 38); cloud(c, 1700 + t * 10, 260, 46)
    shape(c, [(1380, 720), (1560, 520), (1700, 450), (1790, 400), (1880, 430), (1960, 470), (2100, 520), (2100, 760)], hexc("8FC48A"), seed=4)
    shape(c, [(1500, 740), (1640, 600), (1760, 560), (2100, 600), (2100, 780)], hexc("6FAF73"), seed=5)
    shape(c, rect(640, 640, 640, 150), hexc("EFE6D6"), seed=6)
    for i in range(6): shape(c, rect(680 + i * 98, 680, 64, 38), hexc("9DB7CC"), lw=3, off=(3, 3), seed=20 + i)
    shape(c, [(-200, 520), (60, 520), (900, 600), (900, 930), (-200, 930)], hexc("F2F3F1"), seed=7)
    for row in range(3):
        for i in range(8):
            x = 8 + i * 112; y = 640 + row * 92 + i * 6
            if x < 860: shape(c, rect(x, y, 70, 46), hexc("A7C3D6") if (i + row) % 3 else hexc("F6D77A"), lw=3, off=(3, 3), seed=40 + row * 9 + i)
    tx0, tx1, bx0, bx1, ty, by = 1290, 1590, 1230, 1620, 110, 790
    shape(c, [(tx0, ty), (tx1, ty), (bx1, by), (bx0, by)], hexc("DCCDB3"), lw=5, seed=11)
    rnd = random.Random(3)
    for k in range(18):
        y = ty + 40 + k * 36; tt = (y - ty) / (by - ty)
        xl = tx0 + (bx0 - tx0) * tt; xr = tx1 + (bx1 - tx1) * tt
        for side in (0, 1):
            x = xl + 8 if side == 0 else xr - 62
            c.drawPath(wob(rect(x + rnd.uniform(-4, 4), y, 54, 14), amp=1.2, seed=k * 2 + side), paint(hexc("B9A483")))
    for k in range(5):
        for x0 in (1300, 1515): shape(c, rect(x0, 128 + k * 16, 70, 8), hexc("F4EFE6"), lw=2.5, off=(2, 2), seed=300 + k + x0)
    shape(c, [(1345, 120), (1500, 120), (1505, 780), (1340, 780)], hexc("FBF7EE"), lw=4, seed=12)
    emblem(c, 1422, 190, 52, lw=3.5)
    for i, ch in enumerate("新北市立泰山高級中學"):
        text(c, ch, 1422, 300 + i * 50, font("Kaiti TC", 46, 800), hexc("8C5A1E"))
    shape(c, [(-200, 1000), (2100, 980), (2100, 1300), (-200, 1300)], hexc("CFCBC4"), seed=17)
    shape(c, rect(930, 860, 820, 140), hexc("E4B49E"), seed=13)
    shape(c, rect(1100, 880, 90, 120), hexc("2C2A31"), lw=3.5, off=(3, 3), seed=18)
    shape(c, rect(1210, 885, 280, 85), hexc("BFE0EC"), lw=3.5, off=(4, 3), seed=14)
    shape(c, rect(1520, 870, 66, 130), hexc("E66A3E"), lw=3.5, off=(4, 3), seed=15)
    for i, ch in enumerate("泰山高中"): text(c, ch, 1553, 905 + i * 24, font("Kaiti TC", 20, 800), hexc("FFF3D6"))
    shape(c, [(780, 790), (1780, 790), (1830, 850), (820, 860)], hexc("5C606C"), lw=5, seed=16)
    text(c, "NEW TAIPEI MUNICIPAL TAISHAN SENIOR HIGH SCHOOL", 1300, 838, font("Avenir Next Condensed", 34, 700), hexc("F2C75C"))
    for i in range(9): shape(c, rect(40 + i * 92, 880, 14, 200), hexc("2E2C33"), lw=3, off=(2, 2), seed=60 + i)
    for y in (920, 990, 1050): shape(c, rect(30, y, 820, 12), hexc("2E2C33"), lw=3, off=(2, 2), seed=y)
    sw = 6 * math.sin(t * 2.2)
    tree(c, 740, 960, 120, 21, sway=sw); tree(c, 560, 990, 90, 22, "9BCF8C", sway=sw * .7); tree(c, 1860, 980, 110, 23, "72B26E", sway=-sw); tree(c, 70, 900, 80, 24, "6FA96B", sway=sw)

def scene2(c, t):
    a = ease_io(lin(t, 0.0, 1.5)); b = ease_in(lin(t, 2.05, 3.0))
    cx = mix(1422, 1260, a); cy = mix(330, 620, a); z = mix(2.3, 1.0, a)
    cx = mix(cx, 1145, b); cy = mix(cy, 945, b); z = mix(z, 9.0, b)
    c.save(); cam(c, cx, cy, z); gate_world(c, t); c.restore()
    petals(c, t, 18, seed=5)

# ---------------- 第 3 景：力行樓＋導覽角色 ----------------
def sign(c, x, y, zh, en, left, flip=1., hi=0.):
    w = 300; c.save(); c.translate(x, y); c.scale(flip, 1)
    shape(c, rect(-w / 2, -32, w, 64), hexc("FFFFFF"), lw=3.5, off=(3, 3), seed=hash(zh) % 997)
    ax = -w / 2 if left else w / 2 - 62
    shape(c, rect(ax, -32, 62, 64), hexc("F28DB2") if hi > .5 else hexc("7BBF3E"), lw=3.5, off=(2, 2), seed=hash(en) % 997)
    d = -1 if left else 1; m = ax + 31
    line(c, (m - 16 * d, 0), (m + 16 * d, 0), lw=5, seed=3, color=hexc("FFFFFF"))
    line(c, (m + 16 * d, 0), (m + 2 * d, -13), lw=5, seed=4, color=hexc("FFFFFF")); line(c, (m + 16 * d, 0), (m + 2 * d, 13), lw=5, seed=5, color=hexc("FFFFFF"))
    tx = 40 if left else -36
    if abs(flip) > .25:
        text(c, zh, tx, -2, font("PingFang TC", 26, 600), INK); text(c, en, tx, 22, font("Avenir Next", 13, 700), hexc("6E6A66"))
    c.restore()

def lixing_world(c, t, flip, hi):
    sky(c, 0, 400)
    shape(c, rect(-100, -40, 2120, 900), hexc("F3F2EE"), seed=1)                      # 大樓
    for gx in range(-100, 2020, 22): line(c, (gx, -40), (gx, 860), lw=1, seed=gx, color=hexc("E3E1DA"))
    shape(c, rect(-100, 20, 2120, 110), hexc("F7F6F2"), seed=2)
    for i, ch in enumerate("力行樓"): text(c, ch, 640 + i * 320, 100, font("Kaiti TC", 70, 900), hexc("2F3A6B"))
    for y in (300, 560):                                                               # 走廊欄杆
        shape(c, rect(-100, y - 30, 2120, 110), hexc("FAFAF7"), seed=y)
        for k in range(12): shape(c, rect(40 + k * 170, y + 5, 90, 10), hexc("B9B5AC"), lw=2, off=(1, 1), seed=y + k)
    for x in (120, 1380, 1600):                                                        # 窗
        shape(c, rect(x, 430, 240, 90), hexc("8C5A46"), lw=3, off=(3, 3), seed=x)
        for k in range(4): line(c, (x + 30 + k * 55, 435), (x + 50 + k * 55, 515), lw=2, seed=x + k, color=hexc("E9D7C8"))
    shape(c, [(520, 150), (1160, 150), (1160, 380), (1110, 460), (580, 460), (520, 380)], hexc("FBFBF8"), lw=5, seed=3)  # 弧形雨遮
    for gy in range(170, 450, 20): line(c, (540, gy), (1140, gy), lw=1, seed=gy, color=hexc("E5E3DC"))
    shape(c, [(590, 460), (640, 470), (700, 570), (660, 570)], hexc("E9E7E0"), lw=3.5, seed=8)
    shape(c, [(1100, 460), (1150, 470), (1090, 570), (1050, 570)], hexc("E9E7E0"), lw=3.5, seed=9)
    shape(c, rect(690, 560, 400, 200), hexc("3B3A40"), lw=4, seed=4)                    # 樓梯間
    for k in range(9): line(c, (820, 740 - k * 18), (980, 740 - k * 18), lw=2.5, seed=k, color=hexc("8E8C88"))
    # 大階梯
    for k in range(12):
        y0 = 760 + k * 28; x0 = 600 - k * 52; x1 = 1100 + k * 6
        shape(c, [(x0, y0), (x1, y0), (x1, y0 + 28), (x0, y0 + 28)], hexc("E6E1D6") if k % 2 else hexc("DCD6C9"), lw=2.5, off=(2, 2), seed=40 + k)
    shape(c, [(-100, 760), (600, 760), (-100, 1100)], hexc("E9E7E0"), lw=3, seed=60)
    shape(c, blob(250, 760, 300, 70, 61), hexc("7DBE6A"), lw=3.5, seed=61)
    shape(c, [(-200, 1096), (2200, 1096), (2200, 1300), (-200, 1300)], hexc("6E6B70"), seed=62)
    shape(c, [(1100, 840), (2200, 840), (2200, 1100), (1100, 1100)], hexc("E7C2AE"), lw=3.5, seed=63)  # 石板地
    shape(c, blob(1860, 560, 210, 330, 64), hexc("5FAA5C"), lw=4, seed=65)              # 右側大樹
    shape(c, blob(1850, 960, 170, 110, 66), hexc("6FB46A"), lw=3.5, seed=67)
    rnd = random.Random(4)
    for k in range(22): c.drawCircle(1740 + rnd.uniform(0, 240), 900 + rnd.uniform(0, 140), 9, paint(hexc("E8463C")))
    # 指標牌
    shape(c, rect(1200, 270, 26, 430), hexc("7BBF3E"), lw=3.5, off=(3, 2), seed=70)
    shape(c, rect(1204, 700, 18, 400), hexc("2E2C33"), lw=3, off=(2, 2), seed=71)
    sign(c, 1060, 520, "日新樓", "RIXIN BUILDING", True, flip, hi)
    sign(c, 1376, 630, "明德樓", "MINGDE BUILDING", False)

def scene3(c, t, show_chars=True):
    z = mix(1.0, 1.07, ease_io(lin(t, 0, 3))); cx = mix(960, 1080, ease_io(lin(t, 0, 3)))
    fl = lin(t, 1.7, 2.1); flip = math.cos(fl * math.pi * 2) if 0 < fl < 1 else 1.
    c.save(); cam(c, cx, 515, z)
    lixing_world(c, t, flip, fl > .5)
    if show_chars:
        pg = back_out(lin(t, .25, .75)); pb = back_out(lin(t, .45, .95))
        if pg > 0:
            c.save(); c.translate(1010, 1080); c.scale(1, pg); girl(c, 0, 0, 560, wave=t * 9, blink=(int(t * 60) % 150) < 6, bob=4 * abs(math.sin(t * 4.5))); c.restore()
        if pb > 0:
            c.save(); c.translate(1420, 1085); c.scale(1, pb); boy(c, 0, 0, 600, point=ease_out(lin(t, 1.0, 1.4)), blink=(int(t * 60 + 40) % 170) < 6); c.restore()
    c.restore()

# ---------------- 第 4 景：日新樓（低角度、長長的陽台往右延伸）＋落葉 ----------------
def rixin_facade(c, t):
    """平面立面圖（寬 3600、高 1000），之後用透視矩陣貼到畫面上"""
    shape(c, rect(0, 0, 3600, 1000), hexc("F6F4EF"), lw=5, seed=1)
    shape(c, rect(0, 0, 3600, 150), hexc("FBFAF7"), lw=4, seed=2)                 # 頂樓連續窗帶
    for k in range(64):
        shape(c, rect(20 + k * 56, 40, 44, 86), hexc("BFDDEB"), lw=2.5, off=(2, 2), seed=10 + k)
        line(c, (42 + k * 56, 40), (42 + k * 56, 126), lw=1.8, seed=900 + k)
    shape(c, rect(1420, -6, 420, 120), hexc("FBFAF7"), lw=3.5, off=(3, 3), seed=8)
    for i, ch in enumerate("日新樓"): text(c, ch, 1510 + i * 120, 82, font("Kaiti TC", 76, 900), hexc("3A3F5C"))
    for f in range(4):                                                             # 四層：橘粉牆＋白框窗＋陽台
        y = 160 + f * 205
        shape(c, rect(0, y, 3600, 150), hexc("EDB898"), lw=3, off=(3, 3), seed=30 + f)
        for k in range(30):
            x = 30 + k * 120
            if k % 5 == 4: shape(c, rect(x, y, 60, 150), hexc("DCD8D0"), lw=2.5, off=(2, 2), seed=200 + f * 31 + k); continue
            shape(c, rect(x, y + 22, 92, 92), hexc("FFFFFF"), lw=2.5, off=(2, 2), seed=300 + f * 31 + k)
            shape(c, rect(x + 8, y + 30, 76, 76), hexc("CFE6F0"), lw=1.8, off=(1, 1), seed=400 + f * 31 + k)
            line(c, (x + 46, y + 30), (x + 46, y + 106), lw=1.8, seed=500 + k)
        shape(c, rect(0, y + 150, 3600, 55), hexc("FBFAF7"), lw=4, off=(4, 3), seed=60 + f)   # 白色陽台橫帶
        for k in range(72): line(c, (k * 50, y + 162), (k * 50, y + 190), lw=1.5, seed=600 + f * 80 + k, color=hexc("D8D4CA"))
        rnd = random.Random(70 + f)                                                # 陽台上的小人影
        for k in range(16):
            x = rnd.uniform(40, 3560); bob = 3 * math.sin(t * 6 + k)
            c.drawCircle(x, y + 132 - bob, 11, paint(hexc("F6D8C2"))); c.drawCircle(x, y + 132 - bob, 11, paint(INK, 2))
            shape(c, rect(x - 11, y + 142, 22, 10), hexc(rnd.choice(["FFFFFF", "9ED6E8", "F2C14E"])), lw=2, off=(1, 1), seed=700 + f * 20 + k)

def scene4(c, t):
    sky(c, 0, 700)
    cloud(c, 1200 + t * 25, 110, 50); cloud(c, 1650 + t * 18, 230, 36)
    arrive = 1 - ease_out(lin(t, 0, .3))
    ox = mix(0, 1500, ease_io(lin(t, 0, 3))) - arrive * 900
    m = skia.Matrix()
    m.setPolyToPoly([skia.Point(ox, 0), skia.Point(ox + 2000, 0), skia.Point(ox + 2000, 1000), skia.Point(ox, 1000)],
                    [skia.Point(-260, -40), skia.Point(1560, 360), skia.Point(1560, 760), skia.Point(-260, 1010)])
    c.save(); c.clipRect(skia.Rect(-10, -10, 1560, H + 10)); c.concat(m); rixin_facade(c, t); c.restore()
    shape(c, [(1560, 360), (1700, 420), (1700, 750), (1560, 760)], hexc("E4E0D8"), lw=4, seed=5)    # 轉角側牆
    for i, (x, sz) in enumerate([(700, 150), (1250, 120), (1780, 130)]):                          # 中景小樹
        tree(c, x, 900, sz, 80 + i, ["8CCB5A", "A6D46B", "7DBE6A"][i], sway=5 * math.sin(t * 2 + i))
    shape(c, [(-100, 880), (2020, 840), (2020, 1180), (-100, 1180)], hexc("9A948C"), seed=6)       # 地面
    shape(c, blob(1840, 60, 520, 330, 90, 26, .18), hexc("3F8F4C"), lw=4.5, off=(6, 5), seed=91)   # 右上角樹冠
    shape(c, blob(1500, -40, 380, 200, 92, 22, .2), hexc("5FAA5C"), lw=4, off=(6, 5), seed=93)
    rnd = random.Random(11)                                                                         # 前景落葉
    for k in range(70):
        x = rnd.uniform(-60, 1980); y = rnd.uniform(950, 1120); s_ = mix(14, 34, (y - 950) / 170)
        a = rnd.uniform(0, 6)
        q = [(x + math.cos(a) * s_, y + math.sin(a) * s_ * .45), (x + math.cos(a + 1.6) * s_ * .4, y + math.sin(a + 1.6) * s_ * .2),
             (x - math.cos(a) * s_, y - math.sin(a) * s_ * .45), (x - math.cos(a + 1.6) * s_ * .4, y - math.sin(a + 1.6) * s_ * .2)]
        shape(c, q, hexc(rnd.choice(["E8873A", "D9622B", "F0B34A", "B5562E", "9CB04A"])), lw=2.5, off=(2, 2), seed=1200 + k)
    petals(c, t, 26, seed=11, cols=("E8873A", "F0B34A", "D9622B", "F48FB1"))

# ---------------- 第 5 景：圖資大樓長高＋飛出書本 ----------------
def book(c, x, y, s, ang, flap, col, seed):
    c.save(); c.translate(x, y); c.rotate(ang)
    o = s * (.35 + .65 * abs(math.sin(flap)))
    shape(c, [(0, 0), (-s, -o * .5), (-s, s * .9 - o * .5), (0, s * .9)], hexc(col), lw=3, off=(2, 2), seed=seed)
    shape(c, [(0, 0), (s, -o * .5), (s, s * .9 - o * .5), (0, s * .9)], hexc(col), lw=3, off=(2, 2), seed=seed + 1)
    for k in range(3): line(c, (s * .2, s * (.2 + k * .2) - o * .1), (s * .8, s * (.15 + k * .2) - o * .4), lw=2, seed=seed + k, color=hexc("FFFFFF"))
    c.restore()

def scene5(c, t):
    c.save(); cam(c, 960, mix(600, 520, ease_io(lin(t, 0, 3))), mix(1.0, 1.06, lin(t, 0, 3)))
    sky(c, -200, 700); cloud(c, 1500 + t * 10, 160, 40); cloud(c, 320 + t * 14, 260, 36)
    shape(c, [(-300, 960), (2300, 960), (2300, 1400), (-300, 1400)], hexc("6E7480"), seed=1)
    # 一整棟玻璃帷幕大樓：底層柱廊＋六層玻璃盒一層層疊上去（每層微微錯位，像照片裡的懸挑）
    shape(c, rect(560, 830, 860, 130), hexc("2F3440"), lw=4, seed=5)
    for x in (620, 900, 1180, 1370): shape(c, rect(x, 830, 40, 130), hexc("E6E2DA"), lw=3.5, off=(3, 2), seed=6 + x)
    shifts = [0, 40, -20, 60, 10, 50]
    for f in range(6):
        p = back_out(lin(t, .05 + f * .18, .4 + f * .18))
        if p <= 0: continue
        y = 730 - f * 108; yy = mix(-320, y, p); sh = shifts[f]
        x0, x1 = 540 + sh, 1440 + sh
        shape(c, rect(x0, yy, x1 - x0, 96), hexc("7FCBD6"), lw=4.5, off=(5, 4), seed=40 + f)
        c.drawRect(skia.Rect(x0 + 4, yy + 4, x0 + 300, yy + 92), paint(hexc("4E86B8", 150)))       # 左段深色玻璃
        for k in range(10): line(c, (x0 + 20 + k * 28, yy + 6), (x0 + 20 + k * 28, yy + 92), lw=2.2, seed=300 + f * 11 + k, color=hexc("CFE3F0"))
        for k in range(6): line(c, (x0 + 320 + k * 96, yy + 6), (x0 + 320 + k * 96, yy + 92), lw=2.5, seed=60 + f * 9 + k, color=hexc("E0F5F7"))
        c.drawRect(skia.Rect(x0 + 340, yy + 14, x0 + 380, yy + 86), paint(hexc("FFFFFF", 130)))
        line(c, (x0 + 360 + (f * 70) % 300, yy + 20), (x0 + 420 + (f * 70) % 300, yy + 90), lw=4, seed=80 + f, color=hexc("FFFFFF", 160))  # 反光
        shape(c, rect(x0 - 12, yy + 96, x1 - x0 + 24, 16), hexc("3B4250"), lw=3, off=(2, 2), seed=50 + f)
    pg = ease_out(lin(t, 1.25, 1.55))                                                              # 頂樓格柵
    if pg > 0:
        y = 730 - 6 * 108 + 20 + (1 - pg) * -200
        line(c, (580, y), (1480, y), lw=5, seed=70, color=hexc("8A8F99"))
        for k in range(10): line(c, (590 + k * 98, y), (590 + k * 98, y + 76), lw=3, seed=71 + k, color=hexc("8A8F99"))
    c.restore()
    # 樹：左邊樹幹＋上方樹冠（不隨鏡頭，像是站在樹下仰望）
    shape(c, [(-40, 1100), (90, 1100), (120, 300), (60, 0), (-40, 0)], hexc("6B5444"), lw=4.5, off=(5, 4), seed=80)
    shape(c, blob(380, -110, 620, 190, 81, 30, .16), hexc("4E8F4A"), lw=4.5, off=(6, 5), seed=82)
    rnd = random.Random(12)
    for k in range(22):
        t0 = 1.6 + k * .05; q = lin(t, t0, t0 + 1.2)
        if q <= 0 or q >= 1: continue
        sx, sy = rnd.uniform(640, 1400), rnd.uniform(160, 760)
        ang = rnd.uniform(0, math.tau); dist = mix(0, rnd.uniform(500, 1400), ease_out(q))
        x = sx + math.cos(ang) * dist; y = sy + math.sin(ang) * dist * .7 - 200 * q
        book(c, x, y, mix(14, 60, q), rnd.uniform(-30, 30) + q * 90, t * 14 + k, rnd.choice(["F4A7B9", "F8D27A", "9ED6E8", "A9D49A", "C9B6E8"]), 900 + k * 5)

# ---------------- 第 6 景：未來體驗科技教室 ----------------
def gear(c, cx, cy, r, ang, col, teeth=12, seed=0):
    pts = []
    for i in range(teeth * 2):
        rr = r if i % 2 == 0 else r * .8; a = ang + math.tau * i / (teeth * 2)
        pts.append((cx + math.cos(a) * rr, cy + math.sin(a) * rr))
    shape(c, pts, hexc(col), lw=4, off=(4, 3), seed=seed)
    shape(c, ellipse(cx, cy, r * .3, r * .3, 20), hexc("2B3A78"), lw=3.5, off=(2, 2), seed=seed + 1)

def scene6(c, t):
    c.save(); cam(c, 960, 560, mix(1.12, 1.0, ease_out(lin(t, 0, .8))))
    sky(c, -300, 200)
    shape(c, rect(-200, -160, 2320, 1120), hexc("F2F0EB"), lw=5, seed=1)                      # 大樓
    for f, y in enumerate((-120, 150)):                                                       # 二、三樓：窗＋陽台
        for k in range(12):
            x = -160 + k * 190
            shape(c, rect(x, y + 20, 26, 190), hexc("E9B48E") if k % 2 else hexc("D9D6CF"), lw=2.5, off=(2, 2), seed=10 + f * 20 + k)
            shape(c, rect(x + 40, y + 50, 120, 110), hexc("FFFFFF"), lw=2.5, off=(2, 2), seed=40 + f * 20 + k)
            for j in range(3): line(c, (x + 40 + j * 40, y + 50), (x + 40 + j * 40, y + 160), lw=1.8, seed=70 + j)
        shape(c, rect(-200, y + 200, 2320, 40), hexc("FBFAF7"), lw=4, off=(3, 3), seed=90 + f)
        for k in range(70): line(c, (-200 + k * 34, y + 150), (-200 + k * 34, y + 200), lw=2, seed=100 + f * 80 + k, color=hexc("4A4850"))
        line(c, (-200, y + 150), (2120, y + 150), lw=3.5, seed=95 + f)
    # 看板掛在二樓陽台
    on = lin(t, .9, 1.2)
    shape(c, rect(560, 290, 800, 130), hexc("1D2F7A"), lw=5, off=(5, 4), seed=5)
    if on > 0:
        text(c, "當工業4.0遇上人工智慧", 960, 358, font("PingFang TC", 46, 800), hexc("FFE14D") if int(t * 10) % 3 or on >= 1 else hexc("FFFFFF"))
        text(c, "未來體驗科技教室", 960, 402, font("PingFang TC", 28, 600), hexc("FFFFFF"))
    # 一樓：藍色彩繪牆、窗、中間樓梯口
    shape(c, rect(-200, 440, 2320, 500), hexc("EDBE9E"), lw=4, seed=6)
    for x0, x1 in ((-60, 760), (1140, 1500)):
        shape(c, rect(x0, 460, x1 - x0, 480), hexc("2E4FB8"), lw=4.5, off=(4, 3), seed=7 + x0)
        rnd = random.Random(x0)
        for k in range(12):
            x, y = rnd.uniform(x0 + 30, x1 - 30), rnd.uniform(480, 920)
            c.drawPath(wob(ellipse(x, y, 30, 26, 6), seed=100 + k + x0), paint(hexc("4B6DD0"), 3))
    for x in (1560, 1800): shape(c, rect(x, 520, 200, 260), hexc("FFFFFF"), lw=3, off=(2, 2), seed=200 + x)
    gear(c, 180, 640, 110, t * 1.6, "F2C14E", seed=10); gear(c, 340, 760, 64, -t * 2.7 + .2, "F28DB2", 9, seed=12)
    gear(c, 1300, 600, 80, -t * 2.0, "7FD0D8", 10, seed=14); gear(c, 1420, 740, 54, t * 3.0, "F2C14E", 8, seed=16)
    student(c, 560, 900, 300, 0, "F2C14E", 1500, shirt="7FA8F0", pants="2B3A78")             # 彩繪裡的小人
    ry = mix(980, 420, ease_io(lin(t, .5, 2.6)))
    c.save(); c.translate(620, ry); c.rotate(18)
    shape(c, [(0, -80), (30, -26), (30, 54), (-30, 54), (-30, -26)], hexc("FFFFFF"), lw=4, off=(3, 3), seed=20)
    shape(c, ellipse(0, -12, 13, 13, 16), hexc("7FD0D8"), lw=3, off=(2, 2), seed=21)
    shape(c, [(-30, 26), (-54, 72), (-30, 54)], hexc("F28DB2"), lw=3, off=(2, 2), seed=22); shape(c, [(30, 26), (54, 72), (30, 54)], hexc("F28DB2"), lw=3, off=(2, 2), seed=23)
    fl = 28 + 16 * math.sin(t * 40); shape(c, [(-18, 56), (0, 56 + fl * 2), (18, 56)], hexc("FFB347"), lw=3, off=(2, 2), seed=24)
    c.restore()
    shape(c, rect(790, 470, 330, 470), hexc("2B3A78"), lw=4, seed=30)                         # 樓梯口
    for k in range(9): shape(c, rect(850, 900 - k * 46, 210, 40), hexc("5C8FE6"), lw=2.5, off=(2, 2), seed=31 + k)
    # 地面：人行道＋柏油路＋腳踏車架
    shape(c, [(-300, 940), (2300, 940), (2300, 990), (-300, 990)], hexc("D8D2C6"), seed=40)
    shape(c, [(-300, 990), (2300, 990), (2300, 1180), (-300, 1180)], hexc("4C5568"), seed=41)
    shape(c, [(-300, 1180), (2300, 1180), (2300, 1500), (-300, 1500)], hexc("CFC6B6"), seed=42)
    for x in (1420, 1760):
        c.drawPath(wob([(x, 1260), (x, 1150), (x + 40, 1120), (x + 230, 1120), (x + 270, 1150), (x + 270, 1260)], closed=False, seed=x), paint(hexc("C9CDD3"), 16))
        c.drawPath(wob([(x, 1260), (x, 1150), (x + 40, 1120), (x + 230, 1120), (x + 270, 1150), (x + 270, 1260)], closed=False, seed=x), paint(INK, 3))
    c.restore()
    # 行道樹（前景，樹幹＋上方樹冠）
    for x, sd in ((330, 1), (1520, 2)):
        shape(c, [(x - 34, 1100), (x + 34, 1100), (x + 26, 120), (x - 22, 120)], hexc("8A6A4E"), lw=4.5, off=(5, 4), seed=300 + sd)
        shape(c, blob(x, 30, 420, 190, 310 + sd, 26, .18), hexc("7DBE5A" if sd == 1 else "8FCB62"), lw=4.5, off=(6, 5), seed=320 + sd)
    p = ease_out(lin(t, .6, 1.2))
    if p > 0: boy(c, mix(2150, 1800, p), 1100, 470, point=ease_out(lin(t, 1.1, 1.4)), blink=(int(t * 60) % 140) < 6, bob=5 * abs(math.sin(t * 5)))

# ---------------- 第 7 景：地圖牆前的上學人潮 ----------------
def student(c, x, y, h, phase, bag, seed, shirt="FFFFFF", pants="3A4157"):
    s = h / 100; sw = math.sin(phase) * 9 * s
    for d in (-1, 1): line(c, (x + d * 6 * s, y - 40 * s), (x + d * 6 * s + sw * d, y), lw=max(2.5, 7 * s), seed=seed + d, color=hexc(pants))
    shape(c, rect(x - 15 * s, y - 78 * s, 30 * s, 42 * s), hexc(shirt), lw=2.5, off=(2, 2), seed=seed + 3)
    shape(c, rect(x - 19 * s, y - 74 * s, 14 * s, 30 * s), hexc(bag), lw=2.2, off=(1, 1), seed=seed + 4)
    shape(c, ellipse(x, y - 90 * s, 12 * s, 13 * s, 14), hexc("F6D8C2"), lw=2.5, off=(1, 1), seed=seed + 5)
    shape(c, ellipse(x, y - 96 * s, 12.5 * s, 8 * s, 14, math.pi, math.tau), hexc("2E2C33"), lw=2, off=(1, 1), seed=seed + 6)

def mapwall_world(c, t):
    sky(c, -200, 500)
    for i, (x, s_) in enumerate([(200, 260), (700, 320), (1200, 300), (1700, 280), (2200, 300)]):
        shape(c, blob(x, 230, s_, 200, 70 + i), hexc(["6FAF73", "86C383", "5FA060"][i % 3]), lw=4, off=(6, 5), seed=80 + i)
    shape(c, rect(-200, 280, 1900, 520), hexc("F6F5F1"), lw=5, seed=1)
    shape(c, rect(-200, 266, 1900, 26), hexc("C7543F"), lw=3.5, off=(3, 2), seed=2)
    for gx in range(-200, 1700, 26): line(c, (gx, 300), (gx, 790), lw=1, seed=gx, color=hexc("E4E2DB"))
    shape(c, rect(380, 360, 700, 400), hexc("C7543F"), lw=4, off=(4, 3), seed=3)
    shape(c, rect(410, 390, 640, 340), hexc("A9D3E0"), lw=3, off=(2, 2), seed=4)
    rnd = random.Random(5)
    shape(c, blob(640, 540, 230, 150, 6, 24, .2), hexc("9CC48A"), lw=3, off=(3, 3), seed=7)
    shape(c, blob(840, 520, 130, 120, 8, 20, .2), hexc("B9D49A"), lw=3, off=(3, 3), seed=9)
    for k in range(40):
        x, y = 470 + rnd.uniform(0, 460), 430 + rnd.uniform(0, 240)
        line(c, (x, y), (x + rnd.uniform(10, 26), y + rnd.uniform(-6, 6)), lw=2.5, seed=200 + k, color=hexc("B08A5E"))
    teal = hexc("2BA3A8")
    for i, ch in enumerate("泰山蒼翠"): text(c, ch, 1270, 420 + i * 62, font("Kaiti TC", 54, 900), teal)
    for i, ch in enumerate("山川育賢良"): text(c, ch, 1180, 470 + i * 62, font("Kaiti TC", 54, 900), teal)
    for i, ch in enumerate("瀛漢綿長"): text(c, ch, 260, 420 + i * 62, font("Kaiti TC", 54, 900), teal)
    for i, ch in enumerate("豪情滿山岡"): text(c, ch, 170, 470 + i * 62, font("Kaiti TC", 54, 900), teal)
    shape(c, rect(-200, 790, 1900, 30), hexc("C7543F"), lw=3.5, seed=10)
    shape(c, blob(640, 790, 900, 40, 11, 30, .05), hexc("6FAF73"), lw=3.5, seed=12)
    shape(c, [(-400, 820), (3200, 820), (3200, 1400), (-400, 1400)], hexc("4B5466"), seed=13)
    for k in range(-6, 30): line(c, (k * 120, 820), (k * 120 + 300, 1400), lw=3, seed=300 + k, color=hexc("E8C547"))
    for k in range(-6, 30): line(c, (k * 120 + 300, 820), (k * 120, 1400), lw=3, seed=400 + k, color=hexc("E8C547"))
    shape(c, [(1700, 820), (3200, 820), (3200, 1400), (2050, 1400)], hexc("2FA7D6"), lw=4, seed=14)   # 右邊跑道
    for k in range(5): line(c, (1760 + k * 70, 820), (2140 + k * 120, 1400), lw=3, seed=500 + k, color=hexc("FFFFFF"))

def scene7(c, t):
    cx = mix(700, 1500, ease_io(lin(t, 0, 3)))
    c.save(); cam(c, cx, 600, 1.0); mapwall_world(c, t)
    rnd = random.Random(21)
    crowd = []
    for k in range(46):
        x0 = rnd.uniform(-600, 1500); y = rnd.uniform(860, 1180); sp = rnd.uniform(220, 320)
        crowd.append((y, x0 + t * sp, rnd.uniform(0, 6), rnd.choice(["2F5FB0", "C7343A", "2E2C33", "5BA35B", "E9A13B"]), k))
    gx = 300 + t * 300
    for y, x, ph, bag, k in sorted(crowd):
        student(c, x, y, mix(95, 150, (y - 860) / 320), ph + t * 11, bag, 1000 + k * 9)
    c.restore()
    c.save(); cam(c, cx, 600, 1.0)
    girl(c, gx + 120, 1130, 300, wave=t * 9, bob=6 * abs(math.sin(t * 6)))
    boy(c, gx + 300, 1150, 320, point=0, bob=6 * abs(math.sin(t * 6 + 1)))
    c.restore()

# ---------------- 第 8 景：操場俯瞰繞一圈 ----------------
def scene8(c, t):
    c.clear(hexc("7DBE6A"))
    c.save(); cam(c, 0, 0, mix(.82, 1.12, ease_io(lin(t, 0, 3))), rot=mix(-14, 10, ease_io(lin(t, 0, 3))))
    rnd = random.Random(3)
    for k in range(40): tree(c, rnd.uniform(-1500, 1500), rnd.choice([-1, 1]) * rnd.uniform(620, 900), rnd.uniform(50, 90), 900 + k, rnd.choice(["5FAA5C", "86C383", "6FB46A"]))
    def stadium(rx, ry, col, lw=4, seed=0): shape(c, ellipse(0, 0, rx, ry, 72), hexc(col), lw=lw, off=(5, 4), seed=seed)
    stadium(1040, 560, "3C8DD6", 5, 1)
    for k in range(6): c.drawPath(wob(ellipse(0, 0, 1040 - k * 30, 560 - k * 30, 72), seed=10 + k), paint(hexc("E9F2FA"), 2.5))
    stadium(860, 380, "3F9E7A", 4, 2)
    shape(c, rect(-640, -270, 1280, 540), hexc("4A9BE0"), lw=4, off=(4, 3), seed=3)
    line(c, (0, -270), (0, 270), lw=3, seed=4, color=hexc("FFFFFF"))
    for x0 in (-320, 320):
        shape(c, rect(x0 - 230, -160, 460, 320), None, lw=0, line=False)
        c.drawRect(skia.Rect(x0 - 230, -160, x0 + 230, 160), paint(hexc("FFFFFF"), 3))
        for side in (-1, 1):
            shape(c, rect(x0 + side * 230 - (110 if side > 0 else 0), -60, 110, 120), hexc("C9574A"), lw=3, off=(2, 2), seed=20 + x0 + side)
            shape(c, rect(x0 + side * 250 - 8, -40, 16, 80), hexc("FFFFFF"), lw=3, off=(2, 2), seed=30 + x0 + side)
        c.drawCircle(x0, 0, 60, paint(hexc("FFFFFF"), 3))
    # 跑道上的人
    for k in range(10):
        a = t * (.9 + k * .05) + k * .63; r = 1 - (k % 4) * .03
        x, y = math.cos(a) * 950 * r, math.sin(a) * 470 * r
        c.drawCircle(x, y, 16, paint(hexc(["FFFFFF", "F2C14E", "F28DB2"][k % 3]))); c.drawCircle(x, y, 16, paint(INK, 3))
        c.drawCircle(x, y, 7, paint(hexc("2E2C33")))
    # 籃球在兩個籃框間彈
    q = (t * .8) % 1; bx = mix(-570, -70, q) if int(t * .8) % 2 == 0 else mix(-70, -570, q)
    hgt = abs(math.sin(q * math.pi * 3)) * 60
    c.drawOval(skia.Rect(bx - 22, 26, bx + 22, 40), paint(hexc("000000", 60)))
    shape(c, ellipse(bx, -hgt, 20 + hgt * .12, 20 + hgt * .12, 18), hexc("F08A3C"), lw=3.5, off=(2, 2), seed=50)
    c.restore()

# ---------------- 第 9 景：翻滾的不鏽鋼立方體 ----------------
def rot3(v, yaw, pitch):
    x, y, z = v
    cy, sy = math.cos(yaw), math.sin(yaw); x, z = x * cy + z * sy, -x * sy + z * cy
    cp, sp = math.cos(pitch), math.sin(pitch); y, z = y * cp - z * sp, y * sp + z * cp
    return x, y, z

FACES = [  # (四個角, 字)
    ([(-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1)], "人文"),
    ([(1, -1, -1), (1, -1, 1), (1, 1, 1), (1, 1, -1)], "科技"),
    ([(1, -1, 1), (-1, -1, 1), (-1, 1, 1), (1, 1, 1)], "創意"),
    ([(-1, -1, 1), (-1, -1, -1), (-1, 1, -1), (-1, 1, 1)], "誠正勤樸"),
    ([(-1, -1, 1), (1, -1, 1), (1, -1, -1), (-1, -1, -1)], "EMBLEM"),
    ([(-1, 1, -1), (1, 1, -1), (1, 1, 1), (-1, 1, 1)], ""),
]

EMB_ROT = -180
def scene9(c, t):
    sky(c, 0, 700)
    cloud(c, 300 + t * 20, 160, 55); cloud(c, 1500 + t * 15, 120, 45)
    shape(c, [(-100, 560), (2100, 560), (2100, 760), (-100, 760)], hexc("F3F2EE"), seed=1)
    for k in range(14): shape(c, rect(-60 + k * 150, 600, 90, 50), hexc("BFD6E4"), lw=2.5, off=(2, 2), seed=10 + k)
    shape(c, [(-100, 760), (2100, 760), (2100, 1100), (-100, 1100)], hexc("8CC97A"), seed=2)
    rnd = random.Random(4)
    for k in range(60): line(c, (x := rnd.uniform(0, 1920), y := rnd.uniform(790, 1080)), (x + 4, y - 14), lw=2.5, seed=k, color=hexc("6FAF5E"))
    shape(c, ellipse(960, 930, 220, 46, 30), hexc("FFFFFF"), lw=3, off=(2, 2), seed=3)
    # 轉法：0→-90→-180→-270 度，再往前倒露出頂面（校徽）
    yaw = 0.0
    for i, (a, b) in enumerate([(.4, .85), (1.05, 1.5)]): yaw += math.pi / 2 * ease_io(lin(t, a, b))
    yaw += math.radians(28) * (1 - ease_io(lin(t, 1.95, 2.45)))
    pitch = mix(math.radians(18), math.radians(90), ease_io(lin(t, 1.95, 2.45)))
    zoom = mix(1, 2.6, ease_in(lin(t, 2.45, 3.0)))
    S = 250 * zoom; CX, CY = 960, mix(640, 540, lin(t, 1.95, 3)); F = 6.0
    def proj(v):
        x, y, z = rot3(v, yaw, pitch); k = F / (F + z)
        return CX + x * S * k, CY + y * S * k, z
    drawn = []
    for corners, label in FACES:
        P = [proj(v) for v in corners]
        (x0, y0, _), (x1, y1, _), (x2, y2, _) = P[0], P[1], P[2]
        cross = (x1 - x0) * (y2 - y1) - (y1 - y0) * (x2 - x1)
        if cross <= 0: continue
        drawn.append((sum(p[2] for p in P) / 4, P, label, cross))
    for _, P, label, cross in sorted(drawn, key=lambda d: -d[0]):
        quad = [(p[0], p[1]) for p in P]
        light = int(mix(170, 232, clamp(cross / (4 * S * S * .9))))
        shape(c, quad, skia.Color(light, light + 3, light + 8), lw=5, off=(5, 4), seed=hash(label) % 999)
        m = skia.Matrix(); m.setPolyToPoly([skia.Point(-100, -100), skia.Point(100, -100), skia.Point(100, 100), skia.Point(-100, 100)], [skia.Point(*q) for q in quad])
        c.save(); c.concat(m)
        if label == "EMBLEM": c.rotate(EMB_ROT); emblem(c, 0, 0, 82, lw=3)
        elif label:
            n = len(label); fs = 120 if n <= 2 else 66
            for i, ch in enumerate(label):
                if n <= 2: text(c, ch, 0, -20 + (i - .5) * 120 + 40, font("Kaiti TC", fs, 900), hexc("3B3E45"))
                else: text(c, ch, (i % 2 - .5) * 90, (i // 2 - .5) * 90 + 24, font("Kaiti TC", fs, 900), hexc("3B3E45"))
        c.restore()

# ---------------- 第 10 景：小元素拼成校徽＋校名 ----------------
_EMB = {}
def emblem_targets():
    if "pts" in _EMB: return _EMB["pts"]
    arr = np.zeros((H, W, 4), np.uint8); s = skia.Surface(arr); mc = s.getCanvas(); mc.clear(skia.ColorTRANSPARENT)
    set_frame(0); emblem(mc, 960, 400, 230, lw=6)
    a = arr[..., :3].astype(int); alpha = arr[..., 3]
    pts = []; rnd = random.Random(1)
    for gy in range(400 - 240, 400 + 240, 17):
        for gx in range(960 - 240, 960 + 240, 17):
            if alpha[gy, gx] < 128: continue
            r, g, b = a[gy, gx]
            if r > 200 and g < 120: kind, col = "red", rnd.choice(["F28D86", "E8574E", "F4A7B9"])
            elif b > 140 and r < 90: kind, col = "blue", rnd.choice(["6E8FE8", "4F6FD6", "9ED6E8"])
            elif r < 80 and g < 80: kind, col = "ink", "6E6A66"
            else: continue
            pts.append((gx, gy, col))
    _EMB["pts"] = pts; return pts

def mini(c, kind, x, y, s, rot, col, seed):
    c.save(); c.translate(x, y); c.rotate(rot)
    if kind == 0: shape(c, [(-s, s * .2), (0, -s * .7), (s, s * .2), (s, s), (-s, s)], hexc(col), lw=2, off=(1.5, 1.5), seed=seed)
    elif kind == 1: shape(c, rect(-s, -s * .7, s * 2, s * 1.4), hexc(col), lw=2, off=(1.5, 1.5), seed=seed)
    elif kind == 2:
        pts = [(math.cos(math.tau * i / 12) * (s if i % 2 == 0 else s * .7), math.sin(math.tau * i / 12) * (s if i % 2 == 0 else s * .7)) for i in range(12)]
        shape(c, pts, hexc(col), lw=2, off=(1.5, 1.5), seed=seed)
    else: shape(c, [(0, -s), (s * .7, 0), (0, s), (-s * .7, 0)], hexc(col), lw=2, off=(1.5, 1.5), seed=seed)
    c.restore()

def scene10(c, t):
    c.clear(hexc("FBF6EC"))
    pts = emblem_targets(); rnd = random.Random(7)
    real = ease_io(lin(t, 1.3, 1.5))
    if real < 1:
        for i, (gx, gy, col) in enumerate(pts):
            t0 = rnd.uniform(0, .6); q = ease_out(lin(t, t0, t0 + .6))
            a = rnd.uniform(0, math.tau); d = rnd.uniform(1100, 1700)
            sx, sy = 960 + math.cos(a) * d, 400 + math.sin(a) * d
            x, y = mix(sx, gx, q), mix(sy, gy, q)
            if q <= 0: continue
            mini(c, i % 4, x, y, 11 * (1 - real), (1 - q) * rnd.uniform(-200, 200), col, 2000 + i)
    if real > 0:
        c.save(); c.translate(960, 400); sc = 1 + .12 * math.exp(-max(0, t - 1.5) / .12) * abs(math.cos(max(0, t - 1.5) * 20)) if t >= 1.5 else mix(.9, 1, real); c.scale(sc, sc); c.translate(-960, -400)
        emblem(c, 960, 400, 230, lw=6); c.restore()
    tx = ease_out(lin(t, 1.55, 1.95))
    if tx > 0:
        c.save(); c.translate(0, (1 - tx) * 30)
        text(c, "新北市立泰山高級中學", 960, 745, font("PingFang TC", 78, 600), skia.Color(38, 34, 40, int(255 * tx)))
        text(c, "NEW TAIPEI MUNICIPAL TAISHAN SENIOR HIGH SCHOOL", 960, 805, font("Avenir Next", 30, 600), skia.Color(110, 106, 102, int(255 * tx)))
        c.restore()
    mo = ease_out(lin(t, 1.75, 2.1))
    if mo > 0:
        for i, ch in enumerate("誠正勤樸"):
            x = 960 + (i - 1.5) * 120
            shape(c, ellipse(x, 900, 46, 46, 28), hexc(["F4A7B9", "F8D27A", "9ED6E8", "A9D49A"][i]), lw=3.5, off=(3, 3), seed=3000 + i)
            text(c, ch, x, 917 * 1, font("Kaiti TC", 48, 900), INK)
    ch = back_out(lin(t, 1.5, 1.95))
    if ch > 0:
        wv = min(t, 1.8) * 9
        c.save(); c.translate(330, 1090); c.scale(1, ch); girl(c, 0, 0, 520, wave=wv); c.restore()
        c.save(); c.translate(1600, 1095); c.scale(1, ch); boy(c, 0, 0, 560, point=1.0); c.restore()

# ---------------- 過場 ----------------
def cloud_wipe(c, p):
    x = mix(W + 1500, -1500, p)
    for dx, dy, s in [(0, 540, 420), (-500, 260, 300), (-420, 860, 320), (480, 300, 300), (520, 820, 300)]:
        cloud(c, x + dx, dy, s)

def iris(c, p, cx=W / 2, cy=H / 2):
    if p >= 1: return
    path = skia.Path(); path.addRect(skia.Rect(-10, -10, W + 10, H + 10)); path.addCircle(cx, cy, ease_out(p) * 1250)
    path.setFillType(skia.PathFillType.kEvenOdd); c.drawPath(path, paint(hexc("2C2A31")))

def speed_lines(c, a, seed=1, vertical=False):
    if a <= 0: return
    rnd = random.Random(seed + BOIL[0])
    for k in range(26):
        y = rnd.uniform(0, H if not vertical else W); L = rnd.uniform(300, 900); x = rnd.uniform(-200, W)
        col = skia.Color(255, 255, 255, int(220 * a))
        if vertical: c.drawLine(y, x, y, x + L, paint(col, rnd.uniform(4, 10)))
        else: c.drawLine(x, y, x + L, y, paint(col, rnd.uniform(4, 10)))

def flash(c, a):
    if a > 0: c.drawRect(skia.Rect(0, 0, W, H), paint(skia.Color(255, 252, 245, int(255 * clamp(a)))))

SCENES = [scene1, scene2, scene3, scene4, scene5, scene6, scene7, scene8, scene9, scene10]
BEAT = 60 / 160                      # 配樂 160 BPM，每景 8 拍

def bounce(c, s):
    c.translate(W / 2, H * .62); c.scale(s, s); c.translate(-W / 2, -H * .62)

def sparkles(c, t, seed):
    """每小節在畫面邊緣蹦出彩色小星星／圓點／十字，跟著鼓點跳"""
    bar = int(t // (BEAT * 4)); lt = t - bar * BEAT * 4
    if lt > .5: return
    rnd = random.Random(seed * 1000 + bar)
    for k in range(7):
        side = rnd.random()
        x = rnd.uniform(60, 420) if side < .5 else rnd.uniform(1500, 1860)
        y = rnd.uniform(70, 1010)
        p = lin(lt, k * .02, .5); s_ = back_out(lin(p, 0, .4), 2.6) * (1 - ease_in(lin(p, .6, 1))) * rnd.uniform(18, 34)
        if s_ <= .5: continue
        col = hexc(rnd.choice(["F4A7B9", "F8D27A", "9ED6E8", "A9D49A", "C9B6E8", "FFFFFF"]))
        c.save(); c.translate(x, y); c.rotate(rnd.uniform(0, 90) + p * 120)
        kind = k % 3
        if kind == 0: pts = [(math.cos(math.tau * i / 10 - math.pi / 2) * (s_ if i % 2 == 0 else s_ * .45), math.sin(math.tau * i / 10 - math.pi / 2) * (s_ if i % 2 == 0 else s_ * .45)) for i in range(10)]
        elif kind == 1: pts = ellipse(0, 0, s_ * .6, s_ * .6, 16)
        else:
            w = s_ * .28; pts = [(-w, -s_), (w, -s_), (w, -w), (s_, -w), (s_, w), (w, w), (w, s_), (-w, s_), (-w, w), (-s_, w), (-s_, -w), (-w, -w)]
        shape(c, pts, col, lw=3, off=(2, 2), seed=4000 + k)
        c.restore()

# 中英對照簡介字幕（每景一句，老師 12/24 審過定稿；改字只要改這裡，改了要再給老師審）
CAPTIONS = [
    ("歡迎來到泰山高中", "Welcome to Taishan Senior High School"),
    ("走進校門，開啟新的一天", "Step through the gate into a brand-new day"),
    ("力行樓：跟著我們逛校園", "Lixing Building: come explore with us"),
    ("日新樓：每天都有新收穫", "Rixin Building: learn something new every day"),
    ("圖資大樓：在書海裡探索", "The Library: dive into a sea of books"),
    ("未來體驗科技教室：工業 4.0 遇上 AI", "Future Tech Lab: where Industry 4.0 meets AI"),
    ("泰山蒼翠，山川育賢良", "Green hills that nurture bright young minds"),
    ("在操場上盡情揮灑汗水", "Run, play and shine on our sports field"),
    ("人文・科技・創意", "Humanity · Technology · Creativity"),
    ("誠正勤樸", "Sincerity · Integrity · Diligence · Simplicity"),
]
CAP_X = {2: 440}   # 第 3 景角色站中間，字幕往左移

def caption(c, k, lt, hold_t=None):
    zh, en = CAPTIONS[k]
    if k == 9:   # 結尾只在誠正勤樸底下加英文
        a = ease_out(lin(lt, 1.5, 1.8))
        if a > 0: text(c, en, 960, 1000, font("Avenir Next", 30, 600), skia.Color(90, 86, 82, int(255 * a)))
        return
    p = back_out(lin(lt, .18, .48), 2.2); q = ease_in(lin(lt, 2.72, 2.92))
    if p <= 0 or q >= 1: return
    fz, fe = font("PingFang TC", 50, 600), font("Avenir Next", 30, 600)
    w = max(fz.measureText(zh), fe.measureText(en)) + 90; h = 132
    cx = CAP_X.get(k, 960); cy = 968 + q * 220
    c.save(); c.translate(cx, cy); c.scale(clamp(p, 0, 1.2), clamp(p, 0, 1.2))
    shape(c, rect(-w / 2, -h / 2, w, h), hexc("FFFDF7"), lw=4, off=(6, 5), seed=5000 + k)
    shape(c, rect(-w / 2, -h / 2, 16, h), hexc(["F4A7B9", "F8D27A", "9ED6E8", "A9D49A", "C9B6E8"][k % 5]), lw=3, off=(0, 0), seed=5100 + k)
    text(c, zh, 8, -4, fz, INK)
    text(c, en, 8, 42, fe, hexc("5A5652"))
    c.restore()

def _frame(n):
    t = n / FPS
    hold = TOTAL - 1.2
    set_frame(int(min(t, hold) * FPS))          # 最後 1.2 秒線條也停住
    arr = np.zeros((H, W, 4), np.uint8); surf = skia.Surface(arr); c = surf.getCanvas(); c.clear(hexc("FBF6EC"))
    k = min(9, int(t // 3)); lt = t - SC[k]
    # 躍動感：每拍輕輕一跳＋每景開場彈跳登場（只放大不縮小，避免露邊）
    db = t % BEAT
    s = 1 + (.022 if k < 9 else .01) * math.exp(-db / .07)
    if k not in (0, 2, 9): s *= 1 + .16 * math.exp(-lt / .1) * abs(math.cos(lt * 24))
    if t >= hold: s = 1
    c.save(); bounce(c, s)
    if k == 2:   # 第 3 景尾巴：鏡頭甩向右邊
        c.save(); c.translate(-ease_in(lin(lt, 2.75, 3.0)) * 1400, 0); scene3(c, lt); c.restore()
    elif k == 9: scene10(c, min(lt, hold - SC[9]))
    else: SCENES[k](c, lt)
    c.restore()
    if t < SC[9] - .1: sparkles(c, t, k)
    caption(c, k, min(lt, hold - SC[9]) if k == 9 else lt)
    if SC[1] - .45 <= t < SC[1] + .45: cloud_wipe(c, lin(t, SC[1] - .45, SC[1] + .45))
    if SC[2] <= t < SC[2] + .4: iris(c, lin(t, SC[2], SC[2] + .4))
    speed_lines(c, 1 - abs(t - SC[3]) / .25 if abs(t - SC[3]) < .25 else 0, 3)
    for j in (4, 5, 8): speed_lines(c, 1 - abs(t - SC[j]) / .18 if abs(t - SC[j]) < .18 else 0, j, vertical=(j == 5))
    speed_lines(c, 1 - abs(t - SC[7]) / .2 if abs(t - SC[7]) < .2 else 0, 7, vertical=True)
    flash(c, 1 - abs(t - SC[9]) / .14 if abs(t - SC[9]) < .14 else 0)
    return arr[..., :3].copy()

def frame_at(n): return _frame(n)

def render(upto=TOTAL, name="silent.mp4"):
    N = int(round(upto * FPS)); path = os.path.join(OUT, name)
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p",
                           "-vf", "setsar=1,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709", path], stdin=subprocess.PIPE)
    for n in range(N):
        ff.stdin.write(frame_at(n).tobytes())
        if n % 120 == 0: print(f"{n}/{N}", flush=True)
    ff.stdin.close(); ff.wait(); print("done", path)

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["--still"]:
        from PIL import Image
        for i, s in enumerate(a[1:]):
            Image.fromarray(frame_at(int(float(s) * FPS))).save(os.path.join(OUT, f"still{i}.png"))
    elif a[:1] == ["--upto"]: render(float(a[1]), "proof.mp4")
    else: render()
