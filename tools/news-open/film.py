"""TSSH English News 開播片頭（約 10.5 秒，Cinetic Studio 方法製作）

一條視覺規則：「從台灣出發的光」。
  1. 點陣世界地圖以台灣為中心，光從台灣往外擴散點亮，光線連到世界各地
  2. 色帶交換成新聞類別字帶，中央紅色通訊條換字：TAIWAN → THE WORLD → IN ENGLISH
  3. 所有字帶收攏成一道光
  4. 那道光變成台標底線：TSSH ENGLISH NEWS
原創設計：沿用主播台既有的深藍＋紅色 LIVE＋金色 ENGLISH，不模仿任何電視台的標誌或片頭。
時間以 120 BPM（1 拍 = 30 格 @ 60fps）為單位，music.py 用同一張拍表。

用法：
  ~/.local-venvs/cinetic/bin/python film.py              # out/silent.mp4
  ~/.local-venvs/cinetic/bin/python film.py --still 3.2  # out/still.png
"""
import argparse, json, math, os, subprocess, sys
from functools import lru_cache

import cv2 as cv
import numpy as np
import skia

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", ".claude", "skills", "cinetic-studio", "scripts"))
import fx  # noqa: E402

W, H, FPS = 1920, 1080, 60
BEAT = 30
B = lambda b: round(b * BEAT)
TOTAL = B(19.5)  # 9.75 秒（最後 1.2 秒靜止；Cinetic 節奏檢查：原本 10.5 秒台標停太久）

NAVY0, NAVY1 = np.array([5, 10, 26], np.float32), np.array([14, 30, 72], np.float32)
RED = (225, 29, 46)
GOLD = (255, 207, 51)
CYAN = np.array([120, 190, 255], np.float32)

def clamp01(x): return min(1., max(0., x))
def ease(t): t = clamp01(t); return t * t * (3 - 2 * t)
def ease_out(t): t = clamp01(t); return 1 - (1 - t) ** 3
def ease_io(t): t = clamp01(t); return 4 * t ** 3 if t < .5 else 1 - (-2 * t + 2) ** 3 / 2

# ---------- 地圖（台灣置中的等距圓柱投影） ----------
C_LON, C_LAT, PXD = 121.0, 12.0, W / 300  # 每度 6.4 px，左右各看到 150°
def proj(lon, lat):
    L = ((lon - C_LON + 180) % 360) - 180
    return W / 2 + L * PXD, H / 2 - (lat - C_LAT) * PXD

TW = proj(121.5, 25.0)
CITIES = [("TOKYO", 139.7, 35.7), ("SEOUL", 127.0, 37.6), ("SYDNEY", 151.2, -33.9), ("SINGAPORE", 103.8, 1.35),
          ("LONDON", -0.1, 51.5), ("NEW YORK", -74.0, 40.7), ("NAIROBI", 36.8, -1.3), ("SAN FRANCISCO", -122.4, 37.8)]

@lru_cache(None)
def land_mask():
    topo = json.load(open(os.path.join(HERE, "out", "cache", "land-110m.json")))
    sc, tr = topo["transform"]["scale"], topo["transform"]["translate"]
    arcs = []
    for arc in topo["arcs"]:
        x = y = 0; pts = []
        for dx, dy in arc:
            x += dx; y += dy; pts.append((x * sc[0] + tr[0], y * sc[1] + tr[1]))
        arcs.append(pts)
    def ring(idx):
        out = []
        for i in idx:
            a = arcs[i] if i >= 0 else arcs[~i][::-1]
            out += a[1:] if out else a
        return out
    m = np.zeros((H, W), np.uint8)
    for g in topo["objects"]["land"]["geometries"]:
        polys = [g["arcs"]] if g["type"] == "Polygon" else g["arcs"]
        for poly in polys:
            for r in poly:
                pts = ring(r)
                # 經度連續展開，跨接縫的多邊形左右各畫一次
                prev, P = None, []
                for lon, lat in pts:
                    L = ((lon - C_LON + 180) % 360) - 180
                    if prev is not None:
                        while L - prev > 180: L -= 360
                        while prev - L > 180: L += 360
                    prev = L
                    P.append((W / 2 + L * PXD, H / 2 - (lat - C_LAT) * PXD))
                P = np.array(P)
                for sh in (-360 * PXD, 0, 360 * PXD):
                    cv.fillPoly(m, [np.round(P + [sh, 0]).astype(np.int32)], 255)
    return m

@lru_cache(None)
def dots():
    """陸地點陣（alpha 0–1）與每個點到台灣的距離。"""
    m = land_mask()
    a = np.zeros((H, W), np.float32)
    pitch = 11
    for y in range(pitch // 2, H, pitch):
        for x in range(pitch // 2, W, pitch):
            if m[y, x]:
                cv.circle(a, (x, y), 3, 1., -1, cv.LINE_AA)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dist = np.hypot(xx - TW[0], yy - TW[1])
    return a, dist

@lru_cache(None)
def background():
    yy = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]
    xx = np.linspace(-1, 1, W, dtype=np.float32)[None, :, None]
    g = NAVY0 + (NAVY1 - NAVY0) * np.clip(1 - np.hypot(xx * .8, (yy - .45) * 1.6), 0, 1)
    # 淡淡的經緯線
    for lon in range(-180, 181, 30):
        x = int(proj(C_LON + lon, 0)[0])
        if 0 <= x < W: g[:, x] += 6
    for lat in range(-60, 91, 30):
        y = int(proj(0, lat)[1])
        if 0 <= y < H: g[y, :] += 6
    return g

def map_layer(n, reveal, bright=1.):
    """reveal：光從台灣往外擴散的半徑（px）。回傳 float RGB。"""
    a, dist = dots()
    img = background().copy()
    cov = np.clip((reveal - dist) / 60, 0, 1) * a
    rim = np.exp(-((reveal - dist) / 34) ** 2) * a
    img += cov[..., None] * np.array([70, 120, 210], np.float32) * .75 * bright
    img += rim[..., None] * np.array([170, 225, 255], np.float32) * 1.1
    return img

def zoom(img, s, cx, cy):
    m = np.float32([[s, 0, cx - s * cx], [0, s, cy - s * cy]])
    return cv.warpAffine(img, m, (W, H), flags=cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)

# ---------- Skia 繪圖（直接畫在 RGBA 陣列上） ----------
def tf(family, weight=800, width=5):
    return skia.Typeface(family, skia.FontStyle(weight, width, skia.FontStyle.kUpright_Slant))
WORD = tf("Avenir Next", 800)
COND = tf("Avenir Next Condensed", 800, 3)
COND_M = tf("Avenir Next Condensed", 600, 3)
ZH = tf("PingFang TC", 600)

def font(t, size):
    f = skia.Font(t, size); f.setSubpixel(True); f.setEdging(skia.Font.Edging.kAntiAlias); return f

def to_rgba(rgb):
    out = np.empty((H, W, 4), np.uint8)
    out[..., :3] = np.clip(rgb, 0, 255); out[..., 3] = 255
    return out

def glow_paint(color, alpha, sigma=0):
    p = skia.Paint(AntiAlias=True, Color=skia.Color(*color, int(255 * clamp01(alpha))))
    if sigma: p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, sigma))
    p.setBlendMode(skia.BlendMode.kPlus)
    return p

def arc_path(p0, p1, lift=.28):
    (x0, y0), (x1, y1) = p0, p1
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    d = math.hypot(x1 - x0, y1 - y0)
    return (x0, y0), (mx, my - d * lift), (x1, y1)

def bez(p, t):
    (x0, y0), (cx, cy), (x1, y1) = p
    u = 1 - t
    return u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1

def draw_arcs(canvas, n, scale=1., cx=0, cy=0, fade=1.):
    """光線從台灣射向各城市；城市亮點＋名稱。"""
    T = lambda x, y: (cx + (x - cx) * scale, cy + (y - cy) * scale)
    for k, (name, lon, lat) in enumerate(CITIES):
        start = B(1.6) + k * 5
        t = (n - start) / 46
        if t <= 0: continue
        p = arc_path(TW, proj(lon, lat), .22 + .05 * (k % 3))
        head = ease_out(t)
        tail = clamp01(head - .45)
        path = skia.Path()
        steps = 40
        pts = [T(*bez(p, tail + (head - tail) * i / steps)) for i in range(steps + 1)]
        path.moveTo(*pts[0])
        for q in pts[1:]: path.lineTo(*q)
        for sig, w, al in ((10, 10, .35), (0, 3, .95)):
            pa = glow_paint((140, 200, 255), al * fade, sig)
            pa.setStyle(skia.Paint.kStroke_Style); pa.setStrokeWidth(w); pa.setStrokeCap(skia.Paint.kRound_Cap)
            canvas.drawPath(path, pa)
        hx, hy = pts[-1]
        if t < 1.25:
            canvas.drawCircle(hx, hy, 9, glow_paint((220, 240, 255), fade, 8))
        if t >= 1:  # 抵達：城市亮點＋名字
            u = clamp01((t - 1) * 3)
            canvas.drawCircle(hx, hy, 5, glow_paint((255, 255, 255), fade))
            canvas.drawCircle(hx, hy, 6 + 30 * u, glow_paint((140, 200, 255), (1 - u) * .8 * fade, 3))
            f = font(COND_M, 27)
            canvas.drawString(name, hx + 12, hy - 10, f, skia.Paint(AntiAlias=True, Color=skia.Color(220, 232, 255, int(220 * u * fade))))

def draw_taiwan(canvas, n, x, y, alpha=1.):
    """台灣：紅色脈衝環（第 0 格就在動，開場即動作）。"""
    for k in range(3):
        ph = ((n + k * 20) % 60) / 60
        canvas.drawCircle(x, y, 8 + 60 * ph, glow_paint(RED, (1 - ph) * .9 * alpha, 2))
    canvas.drawCircle(x, y, 7, glow_paint((255, 90, 100), alpha, 3))
    canvas.drawCircle(x, y, 4, glow_paint((255, 255, 255), alpha))

# ---------- 新聞類別字帶 ----------
ROWS = [("WORLD  ·  SCIENCE  ·  CULTURE  ·  ", "out", -1), ("TECHNOLOGY  ·  SPORTS  ·  ", "gold", 1),
        ("CLIMATE  ·  SPACE  ·  HEALTH  ·  ", "out", -1), (None, "bar", 0),
        ("EDUCATION  ·  NATURE  ·  ", "white", 1), ("ECONOMY  ·  TRAVEL  ·  ARTS  ·  ", "out", -1),
        ("TAIWAN  ·  ASIA  ·  THE WORLD  ·  ", "gold", 1)]
ROW_H = H / len(ROWS)

@lru_cache(None)
def strip(text, style):
    f = font(COND, 128)
    w1 = int(round(f.measureText(text * 2) - f.measureText(text)))  # 一個循環的真實寬度（含字尾空白）
    w = w1 * 3
    h = int(ROW_H)
    surf = skia.Surface(w, h); c = surf.getCanvas(); c.clear(skia.ColorTRANSPARENT)
    p = skia.Paint(AntiAlias=True)
    if style == "out":
        p.setStyle(skia.Paint.kStroke_Style); p.setStrokeWidth(2.2); p.setColor(skia.Color(170, 195, 240, 150))
    else:
        p.setColor(skia.Color(*GOLD) if style == "gold" else skia.Color(235, 242, 255))
    c.drawString(text * 4, 0, h * .5 + 46, f, p)
    return surf.makeImageSnapshot().toarray(colorType=skia.ColorType.kRGBA_8888_ColorType).astype(np.float32) / 255, w1

SLOT = [(B(6.0), "TAIWAN"), (B(7.0), "THE WORLD"), (B(8.0), "IN ENGLISH")]

def ribbons(n, squeeze=0.):
    """字帶畫面（float RGB）。squeeze 0→1：所有字帶往中線收攏成一道光。"""
    img = background() * .8
    t = n / FPS
    for r, (text, style, d) in enumerate(ROWS):
        # 收攏：每一列錯開時間，往中線壓扁
        s_r = ease_io((squeeze * 1.6) - abs(r - 3) * .12)
        yc = (r + .5) * ROW_H
        yc = yc + (H / 2 - yc) * s_r
        hscale = max(.004, 1 - s_r)
        if style == "bar":
            bh = ROW_H * .92 * hscale
            y0, y1 = int(yc - bh / 2), int(math.ceil(yc + bh / 2))
            img[y0:y1] = np.array(RED, np.float32) * (1 + .25 * s_r)
            continue
        rgba, w1 = strip(text, style)
        speed = (150 + 70 * (r % 3)) * d
        off = int((t * speed + r * 237) % w1)
        sl = rgba[:, w1 - off: w1 - off + W] if d > 0 else rgba[:, off: off + W]
        if sl.shape[1] < W: continue
        blur = int(abs(speed) / FPS * .9) * 2 + 1
        sl = cv.blur(sl, (blur, 1))
        hh = max(1, int(round(ROW_H * hscale)))
        sl = cv.resize(sl, (W, hh), interpolation=cv.INTER_AREA)
        y0 = int(round(yc - hh / 2))
        a = sl[..., 3:4]
        y1 = min(H, y0 + hh)
        img[y0:y1] = img[y0:y1] * (1 - a[: y1 - y0]) + sl[: y1 - y0, :, :3] * 255 * a[: y1 - y0] * (1 + 1.5 * s_r)
    return img

def slot_text(canvas, n, squeeze):
    """中央紅條裡的字：同一條基線換字（Cinetic focus：小位移＋對焦）。"""
    if squeeze > .2: return
    cur = None
    for start, txt in SLOT:
        if n >= start: cur = (start, txt)
    if cur is None: return
    start, txt = cur
    u = clamp01((n - start) / 10)
    f = font(WORD, 96)
    w = f.measureText(txt)
    p = skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255, int(255 * u * (1 - squeeze * 5))))
    if u < 1: p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 6 * (1 - u)))
    canvas.drawString(txt, W / 2 - w / 2, H / 2 + 34 + 14 * (1 - ease_out(u)), f, p)

# ---------- 台標 ----------
LOGO_Y = 560
def logo(canvas, n, start):
    t = n - start
    f = font(WORD, 150)
    parts = [("TSSH ", (255, 255, 255)), ("ENGLISH", GOLD), (" NEWS", (255, 255, 255))]
    widths = [f.measureText(s) for s, _ in parts]
    total = sum(widths)
    x = W / 2 - total / 2
    # 逐詞進場：小位移＋對焦
    for k, ((s, col), wd) in enumerate(zip(parts, widths)):
        u = clamp01((t - k * 5) / 12)
        if u <= 0: x += wd; continue
        p = skia.Paint(AntiAlias=True, Color=skia.Color(*col, int(255 * u)))
        if u < 1: p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 10 * (1 - u)))
        canvas.drawString(s, x, LOGO_Y + 22 * (1 - ease_out(u)), f, p)
        x += wd
    # 玻璃光澤：斜向亮帶掃過字（只出現在字上）
    sw = (t - 30) / 30
    if 0 < sw < 1:
        canvas.saveLayer()
        xx = W / 2 - total / 2
        for (s, col), wd in zip(parts, widths):
            canvas.drawString(s, xx, LOGO_Y, f, skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255)))
            xx += wd
        cxs = W / 2 - total / 2 - 200 + (total + 400) * ease_io(sw)
        sh = skia.GradientShader.MakeLinear([skia.Point(cxs - 120, LOGO_Y - 140), skia.Point(cxs + 120, LOGO_Y + 20)],
                                            [skia.Color(255, 255, 255, 0), skia.Color(255, 255, 255, 230), skia.Color(255, 255, 255, 0)])
        canvas.drawRect(skia.Rect(0, LOGO_Y - 200, W, LOGO_Y + 60), skia.Paint(Shader=sh, BlendMode=skia.BlendMode.kSrcIn))
        canvas.restore()
    # LIVE 紅牌（從左邊擦入）＋紅點
    u = ease_out((t - 14) / 12)
    if u > 0:
        lx, ly, lw, lh = W / 2 - total / 2, LOGO_Y - 230, 150, 54
        canvas.save(); canvas.clipRect(skia.Rect(lx, ly - 5, lx + lw * u, ly + lh + 5))
        canvas.drawRRect(skia.RRect.MakeRectXY(skia.Rect(lx, ly, lx + lw, ly + lh), 6, 6), skia.Paint(AntiAlias=True, Color=skia.Color(*RED)))
        blink = .55 + .45 * math.cos(t / 9)
        canvas.drawCircle(lx + 30, ly + lh / 2, 9, skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255, int(255 * blink))))
        canvas.drawString("LIVE", lx + 50, ly + 39, font(WORD, 32), skia.Paint(AntiAlias=True, Color=skia.Color(255, 255, 255)))
        canvas.restore()
    # 副標
    u = clamp01((t - 24) / 14)
    if u > 0:
        a = int(255 * u)
        f2, f3 = font(ZH, 42), font(COND_M, 38)
        s1, s2 = "時事英文主播台", "TODAY'S TOP STORIES"
        w1, w2 = f2.measureText(s1), f3.measureText(s2)
        gap = 46
        x0 = W / 2 - (w1 + gap + w2) / 2
        y = LOGO_Y + 120 + 10 * (1 - ease_out(u))
        canvas.drawString(s1, x0, y, f2, skia.Paint(AntiAlias=True, Color=skia.Color(225, 232, 245, a)))
        canvas.drawRect(skia.Rect(x0 + w1 + gap / 2 - 1.5, y - 34, x0 + w1 + gap / 2 + 1.5, y + 4), skia.Paint(Color=skia.Color(*RED, a)))
        canvas.drawString(s2, x0 + w1 + gap, y, f3, skia.Paint(AntiAlias=True, Color=skia.Color(*GOLD, a)))
    return total

def light_line(canvas, y, half, alpha, thick=4):
    """一道水平的光（帶 anamorphic 光暈）。"""
    if alpha <= 0 or half <= 0: return
    for sig, th, al, col in ((40, 30, .35, (90, 150, 255)), (10, 10, .6, (180, 215, 255)), (0, thick, 1, (255, 255, 255))):
        p = glow_paint(col, al * alpha, sig)
        canvas.drawRect(skia.Rect(W / 2 - half, y - th / 2, W / 2 + half, y + th / 2), p)

# ---------- 分鏡 ----------
def frame_at(n):
    return np.clip(_frame(n), 0, 255).astype(np.uint8)

def _frame(n):
    # 0–4.8 拍：點陣地圖從台灣亮起、光線射向世界
    if n < B(5.4):
        reveal = 30 + 2300 * ease_io(n / B(3.4)) ** 1.15
        s = 1 + .07 * (n / B(5.4))
        rgb = zoom(map_layer(n, reveal), s, *TW)
        if n >= B(4.8):  # 4.8–5.4 拍：色帶交換成字帶
            t = (n - B(4.8)) / B(.6)
            cuts = [round(ROW_H * k) for k in range(1, len(ROWS))]
            rgb_r = ribbons(n)
            rgb = fx.bands(np.clip(rgb, 0, 255).astype(np.uint8), np.clip(rgb_r, 0, 255).astype(np.uint8), t,
                           cuts=cuts, order=[.6, .3, 0, .15, .45, .75, 1], lag=.45, blur=48, direction=[-1, 1, -1, 1, -1, 1, -1]).astype(np.float32)
            return rgb
        arr = to_rgba(rgb)
        c = skia.Surface(arr).getCanvas()
        draw_arcs(c, n, s, *TW)
        draw_taiwan(c, n, *TW)
        return arr[..., :3]
    # 5.4–10 拍：新聞類別字帶，中央紅條換字
    if n < B(10):
        arr = to_rgba(ribbons(n))
        slot_text(skia.Surface(arr).getCanvas(), n, 0)
        return arr[..., :3]
    # 10–13 拍：字帶收攏成一道光
    if n < B(13):
        sq = (n - B(10)) / B(2.2)
        img = ribbons(n, squeeze=clamp01(sq))
        img *= 1 - .6 * ease(sq - .6)
        arr = to_rgba(img); c = skia.Surface(arr).getCanvas()
        slot_text(c, n, clamp01(sq))
        light_line(c, H / 2, W / 2 * (1 - .25 * ease(sq - .5)), ease((sq - .55) * 3))
        return arr[..., :3]
    # 13 拍起：光線下移變成台標底線，台標組成，背景是淡淡的地圖
    t = n - B(13)
    drift = clamp01((n - B(13)) / (TOTAL - B(2.4) - B(13)))  # 最後 1.2 秒完全靜止
    bgimg = zoom(map_layer(n, 3000, .35), 1.12 - .04 * ease_out(drift), *TW) * (.45 + .25 * ease(t / 30))
    arr = to_rgba(bgimg); c = skia.Surface(arr).getCanvas()
    total = logo(c, n, B(13) + 6)
    mv = ease_io(t / 16)
    y = H / 2 + (LOGO_Y + 46 - H / 2) * mv
    half = (W / 2 * .75) + (total / 2 + 20 - W / 2 * .75) * mv
    light_line(c, y, half, 1, thick=4 + 2 * mv)
    return arr[..., :3]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--still", type=float)
    ap.add_argument("--out", default=os.path.join(HERE, "out", "silent.mp4"))
    a = ap.parse_args()
    if a.still is not None:
        cv.imwrite(os.path.join(HERE, "out", "still.png"), np.ascontiguousarray(frame_at(round(a.still * FPS))[:, :, ::-1]))
        return
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-vf", "setsar=1,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709",
           "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", a.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for n in range(TOTAL):
        p.stdin.write(np.ascontiguousarray(frame_at(n), dtype=np.uint8).tobytes())
        if n % 120 == 0: print(f"{n / FPS:4.1f}s", flush=True)
    p.stdin.close(); p.wait(); print("done", a.out)

if __name__ == "__main__":
    main()
