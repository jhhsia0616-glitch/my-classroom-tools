"""導覽角色：力行樓前的制服男女（依學校人形立牌簡化重畫）。
(x, y) 是兩腳中間的地面點，h 是身高（像素）。"""
import math
import skia
from lib import *

SKIN, SKIN_D = hexc("F6D8C2"), hexc("EBBBA0")
SHIRT, NAVY, NAVY_L = hexc("FBFCFE"), hexc("3A4157"), hexc("4C5570")

def _arm(c, sx, sy, ang, L, w, seed, hand_wave=0., peace=False):
    """從肩膀 (sx, sy) 往 ang（度，0=往下）伸出的手臂：短袖＋皮膚＋手"""
    c.save(); c.translate(sx, sy); c.rotate(ang)
    shape(c, rect(-w * .62, -w * .2, w * 1.24, L * .34), SHIRT, lw=3, off=(2, 2), seed=seed)
    shape(c, rect(-w * .38, L * .3, w * .76, L * .62), SKIN, lw=3, off=(2, 2), seed=seed + 1)
    c.translate(0, L * .95); c.rotate(hand_wave)
    shape(c, ellipse(0, w * .2, w * .48, w * .55, 14), SKIN, lw=3, off=(2, 2), seed=seed + 2)
    if peace:
        for dx in (-.18, .2):
            shape(c, rect(w * dx - w * .1, -w * .6 + w * .2, w * .22, w * .75), SKIN, lw=2.5, off=(1, 1), seed=seed + 3 + int(dx * 10))
    c.restore()

def _face(c, cx, cy, r, blink, seed, smile=1.):
    ey = cy + r * .12
    for dx in (-.36, .36):
        if blink: line(c, (cx + r * dx - r * .1, ey), (cx + r * dx + r * .1, ey), lw=3.5, seed=seed)
        else:
            c.drawOval(skia.Rect(cx + r * dx - r * .09, ey - r * .14, cx + r * dx + r * .09, ey + r * .14), paint(INK))
            c.drawCircle(cx + r * dx + r * .03, ey - r * .06, r * .035, paint(hexc("FFFFFF")))
    p = skia.Path(); p.moveTo(cx - r * .17, cy + r * .45); p.quadTo(cx, cy + r * (.45 + .2 * smile), cx + r * .17, cy + r * .45)
    c.drawPath(p, paint(INK, 3.2))
    for dx in (-.55, .55): c.drawCircle(cx + r * dx, cy + r * .4, r * .12, paint(hexc("F5A9B0", 150)))

def _patch(c, x, y, s): c.drawCircle(x, y, s, paint(hexc("FFFFFF"))); c.drawCircle(x, y, s, paint(INK, 2)); c.drawCircle(x, y, s * .55, paint(hexc("D9342B")))

def girl(c, x, y, h, wave=0., blink=False, bob=0.):
    s = h / 520; c.save(); c.translate(x, y - bob); c.scale(s, s)
    for dx, sd in ((-38, 11), (34, 12)):     # 腿、襪子、鞋
        shape(c, rect(dx - 15, -205, 30, 160), SKIN, lw=3.5, off=(3, 2), seed=sd)
        shape(c, rect(dx - 16, -70, 32, 42), hexc("FFFFFF"), lw=3, off=(2, 2), seed=sd + 20)
        shape(c, [(dx - 22, -30), (dx + 26, -30), (dx + 34, 0), (dx - 24, 0)], hexc("4A4A52"), lw=3.5, off=(2, 2), seed=sd + 40)
    shape(c, [(-75, -330), (75, -330), (112, -195), (-112, -195)], NAVY, lw=4, off=(4, 3), seed=13)   # 百褶裙
    for k in range(-3, 4): line(c, (k * 16, -320), (k * 30, -200), lw=2.2, seed=50 + k, color=hexc("252A3B"))
    shape(c, [(-62, -455), (62, -455), (76, -325), (-76, -325)], SHIRT, lw=4, off=(3, 3), seed=14)    # 上衣
    shape(c, [(-30, -455), (0, -430), (30, -455), (0, -446)], SHIRT, lw=3, off=(1, 1), seed=15)
    _patch(c, 32, -405, 11)
    _arm(c, -64, -445, 14, 120, 30, 60)                                     # 放下的手
    _arm(c, 64, -445, -150 + 18 * math.sin(wave), 120, 30, 70, hand_wave=10 * math.sin(wave * 1.3))   # 揮手
    shape(c, [(30, -520), (64, -505), (74, -400), (58, -300), (44, -320), (40, -420)], hexc("B88A6A"), lw=3.5, off=(3, 3), seed=80)  # 馬尾
    shape(c, rect(-11, -478, 22, 28), SKIN, lw=3, off=(2, 2), seed=81)       # 脖子
    shape(c, ellipse(0, -525, 54, 60, 30), SKIN, lw=4, off=(3, 3), seed=82)  # 頭
    shape(c, [(-58, -520), (-50, -572), (-10, -592), (36, -586), (60, -548), (58, -510), (30, -548), (-10, -545), (-40, -525)], hexc("C79A78"), lw=3.5, off=(3, 3), seed=83)
    _face(c, 0, -520, 50, blink, 84)
    c.restore()

def boy(c, x, y, h, point=0., blink=False, bob=0.):
    s = h / 560; c.save(); c.translate(x, y - bob); c.scale(s, s)
    for dx, sd in ((-34, 21), (34, 22)):
        shape(c, [(dx - 24, -300), (dx + 24, -300), (dx + 22, -30), (dx - 22, -30)], NAVY, lw=4, off=(3, 3), seed=sd)
        shape(c, [(dx - 28, -34), (dx + 30, -34), (dx + 42, 0), (dx - 28, 0)], hexc("F1F2F6"), lw=3.5, off=(2, 2), seed=sd + 40)
    shape(c, [(-70, -495), (70, -495), (78, -290), (-78, -290)], SHIRT, lw=4, off=(3, 3), seed=24)
    shape(c, [(-34, -495), (0, -468), (34, -495), (0, -484)], SHIRT, lw=3, off=(1, 1), seed=25)
    line(c, (0, -470), (0, -300), lw=2.2, seed=26)
    _patch(c, 36, -440, 12)
    _arm(c, 72, -482, 18, 130, 32, 90)
    _arm(c, -72, -482, mix(20, 118, point), 135, 32, 100, peace=point > .5)   # 指向左上
    shape(c, rect(-12, -520, 24, 30), SKIN, lw=3, off=(2, 2), seed=27)
    shape(c, ellipse(0, -568, 56, 62, 30), SKIN, lw=4, off=(3, 3), seed=28)
    shape(c, [(-60, -560), (-58, -610), (-30, -640), (10, -646), (48, -632), (64, -596), (60, -556), (40, -590), (0, -600), (-30, -586)], hexc("2F4D63"), lw=3.5, off=(3, 3), seed=29)
    _face(c, 0, -562, 52, blink, 30, smile=1.3)
    c.restore()
