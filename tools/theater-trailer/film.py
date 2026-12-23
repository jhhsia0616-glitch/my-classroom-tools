"""AI 語言小劇場 20 秒預告（Cinetic Studio 試做）

一條規則：畫面上永遠只有「一行字」可讀，那一行字就是通往短片的門——
片語開出裂縫進入影片、同一個位置換片語、最後整面影片牆收成片名。
時間以 120 BPM 的拍子為單位（1 拍 = 0.5 秒 = 30 格 @ 60fps），音樂在 music.py 用同一張拍表。

用法：
  ~/.local-venvs/cinetic/bin/python film.py              # 輸出 out/silent.mp4（無聲）
  ~/.local-venvs/cinetic/bin/python film.py --still 7.2  # 輸出單張 out/still.png 檢查
"""
import argparse, math, os, subprocess, sys
from functools import lru_cache

import cv2 as cv
import numpy as np
import skia

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", ".claude", "skills", "cinetic-studio", "scripts"))
import fx  # noqa: E402  Cinetic 的合成工具

W, H, FPS = 1920, 1080, 60
BEAT = 30  # 格
TOTAL = 35 * BEAT + 36  # 35 拍＋片尾靜止 1.2 秒（Cinetic 節奏檢查：原本片名停太久）
YT = os.path.join(HERE, "..", "vox-promo-video", "public", "assets", "yt")

NAVY = (11, 24, 48)
YELLOW = (255, 216, 61)
WHITE = (255, 255, 255)

# ---------- 素材 ----------
@lru_cache(None)
def plate(i):
    """第 i 部（1–31）縮圖放大成全畫面 RGB。"""
    im = cv.imread(os.path.join(YT, f"v{i:02d}.jpg"))[:, :, ::-1]
    return cv.resize(im, (W, H), interpolation=cv.INTER_CUBIC)

@lru_cache(None)
def tile(i, w=384):
    h = round(w * 9 / 16)
    im = cv.resize(cv.imread(os.path.join(YT, f"v{i:02d}.jpg"))[:, :, ::-1], (w, h), interpolation=cv.INTER_AREA)
    a = np.full((h, w, 1), 255, np.uint8)
    return np.concatenate([im, a], 2)

def bg(color=NAVY):
    return np.full((H, W, 3), color, np.uint8)

def push(img, t, s0=1.0, s1=1.06, cx=W / 2, cy=H / 2):
    s = s0 + (s1 - s0) * t
    m = np.float32([[s, 0, cx - s * cx], [0, s, cy - s * cy]])
    return cv.warpAffine(img, m, (W, H), flags=cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)

def ease(t):
    t = min(1, max(0, t))
    return t * t * (3 - 2 * t)

# ---------- 字（Skia 排字，輸出 premultiplied RGBA） ----------
FONTS = {"zh": "PingFang TC", "ja": "Hiragino Sans", "en": "Avenir Next"}

@lru_cache(None)
def line(runs, size=84, weight=600):
    """runs = ((文字, 字型代號, (r,g,b)), ...)；回傳 (rgba, 基線 y)。"""
    style = skia.FontStyle(weight, skia.FontStyle.kNormal_Width, skia.FontStyle.kUpright_Slant)
    fonts = [skia.Font(skia.Typeface(FONTS[f], style), size if f != "zh" else size * .92) for _, f, _ in runs]
    for f in fonts:
        f.setSubpixel(True); f.setEdging(skia.Font.Edging.kAntiAlias)
    widths = [f.measureText(t) for (t, _, _), f in zip(runs, fonts)]
    pad = 60
    w = int(sum(widths) + pad * 2)
    h = int(size * 1.6 + pad * 2)
    surf = skia.Surface(w, h)
    c = surf.getCanvas(); c.clear(skia.Color4f(0, 0, 0, 0))
    x, base = pad, pad + size * 1.1
    for (t, _, col), f, wd in zip(runs, fonts, widths):
        paint = skia.Paint(AntiAlias=True, Color=skia.Color(*col))
        c.drawString(t, x, base, f, paint)
        x += wd
    rgba = surf.makeImageSnapshot().toarray(colorType=skia.ColorType.kRGBA_8888_ColorType)
    return rgba, base  # skia 輸出已是 premultiplied

def phrase(en, zh, ja=False):
    return ((en, "ja" if ja else "en", YELLOW), ("  ·  ", "en", (200, 205, 215)), (zh, "zh", WHITE))

def put_line(img, runs, y, arrive=None, frame=0, size=84, weight=600, shadow=True):
    """把一行字放在畫面水平置中、基線 y；arrive=進場格數（Cinetic focus：小位移＋失焦對焦）。"""
    rgba, base = line(runs, size, weight)
    h, w = rgba.shape[:2]
    if arrive is not None:
        t = (frame - arrive) / 11
        if t < 0:
            return img
        rgba = fx.rack(rgba, min(t, 1), shift=(0, 16), sigma=5)
    x, top = round((W - w) / 2), round(y - base)
    if shadow:  # 柔和的深色襯底，讓字在照片上可讀
        a = rgba[..., 3].astype(np.float32) / 255
        sh = cv.GaussianBlur(a, (0, 0), 14) * .75
        sh_rgba = np.zeros_like(rgba); sh_rgba[..., 3] = (sh * 255).astype(np.uint8)
        img = fx.over(img, sh_rgba, (x, top + 4))
    return fx.over(img, rgba, (x, top))

def top_scrim(img, amt=.68):
    g = np.linspace(amt, 0, 380, dtype=np.float32)[:, None, None]
    out = img.astype(np.float32)
    out[:380] *= (1 - g)
    return out.astype(np.uint8)

# ---------- 影片牆 ----------
@lru_cache(None)
def wall():
    """8×4 的影片牆：31 部縮圖＋一格黃底「31」。"""
    img = bg()
    tw, th = 236, 133
    gap = 4
    ox, oy = (W - (8 * tw + 7 * gap)) // 2, 290
    for k in range(32):
        r, cidx = divmod(k, 8)
        x, y = ox + cidx * (tw + gap), oy + r * (th + gap)
        if k < 31:
            img[y:y + th, x:x + tw] = cv.resize(plate(k + 1), (tw, th), interpolation=cv.INTER_AREA)
        else:
            img[y:y + th, x:x + tw] = YELLOW
            rgba, base = line((("31", "en", NAVY),), 84, 800)
            img = fx.over(img, rgba, (x + tw // 2 - rgba.shape[1] // 2, y + th // 2 - round(base * .72)))
    return img, (ox, oy, tw, th, gap)

def wall_tile_center(k):
    _, (ox, oy, tw, th, gap) = wall()
    r, c = divmod(k, 8)
    return ox + c * (tw + gap) + tw / 2, oy + r * (th + gap) + th / 2

# ---------- 分鏡（單位：格） ----------
B = lambda b: round(b * BEAT)
RAPID = [(10, "bet", "好啊", False), (21, "nailed it", "完美達成", False), (14, "FOMO", "害怕錯過", False),
         (27, "エグい", "太猛了", True), (15, "my bad", "我的錯", False), (1, "snatched", "造型滿分", False),
         (31, "ワンチャン", "說不定有機會", True), (22, "Good call", "好主意", False)]

def passing(frame):
    """開場：兩排真實縮圖在不同深度往反方向流過，中間保留一條讀字的通道。"""
    img = bg()
    t = frame / FPS
    for row, (y, ids, speed, accel, sc) in enumerate([
        (215, [5, 8, 12, 3, 20, 9, 17, 25, 2], -620, -260, .78),
        (865, [28, 13, 6, 19, 26, 11, 30, 4, 16], 700, -180, .9)]):
        step = 384 * sc + 26
        off = speed * t + .5 * accel * t * t
        vel = (speed + accel * t) / FPS
        for j, i in enumerate(ids):
            x = (j * step + off) % (len(ids) * step) - step
            img = fx.stamp(img, tile(i), (x, y), scale=sc, travel=(vel, 0), shutter=.45, sigma=.6 if row == 0 else 0)
    return img

def frame_at(n):
    # 0–4 拍：流動的縮圖＋ no cap
    if n < B(4):
        img = passing(n)
        img = put_line(img, phrase("no cap", "不騙你"), H / 2 + 30, arrive=12, frame=n, size=96)
        return img
    # 4–4.4 拍：那一行字變成裂縫，打開進入《No cap!》
    if n < B(4.4):
        t = (n - B(4)) / (B(4.4) - B(4))
        a = put_line(passing(n), phrase("no cap", "不騙你"), H / 2 + 30, size=96)
        return fx.split(a, plate(6), t, axis="y", pivot=.5, bend=.3, roll=.3)
    # 4.4–6.5 拍：No cap! 影片＋同一個位置的字
    if n < B(6.5):
        t = (n - B(4.4)) / (B(6.5) - B(4.4))
        img = top_scrim(push(plate(6), t))
        return put_line(img, phrase("No cap!", "不騙你、說真的"), 200, size=84)
    # 6.5–7.1 拍：解析度切換到《Let him cook!》（同一行字換內容）
    if n < B(7.1):
        t = (n - B(6.5)) / (B(7.1) - B(6.5))
        img = fx.coarse_cut(push(plate(6), 1), push(plate(20), 0, 1.0, 1.05), t, origin=(1150, 470), cell=48, peak=7 / 17)
        runs = phrase("No cap!", "不騙你、說真的") if t < 7 / 17 else phrase("Let him cook!", "讓他發揮吧")
        return put_line(top_scrim(img), runs, 200, size=84)
    if n < B(8):
        t = (n - B(6.5)) / (B(8) - B(6.5))
        return put_line(top_scrim(push(plate(20), t, 1.0, 1.05)), phrase("Let him cook!", "讓他發揮吧"), 200, size=84)
    # 8–8.6 拍：橫向色帶交換到《You're killing it!》
    if n < B(8.6):
        t = (n - B(8)) / (B(8.6) - B(8))
        img = fx.bands(push(plate(20), 1, 1.0, 1.05), plate(13), t, cuts=[270, 540, 810], order=[.2, 0, .55, 1], lag=.4, blur=30, direction=[1, -1, 1, -1])
        return top_scrim(img)
    if n < B(10):
        t = (n - B(8.6)) / (B(10) - B(8.6))
        return put_line(top_scrim(push(plate(13), t)), phrase("You're killing it!", "你表現超棒"), 200, arrive=B(8.6), frame=n, size=84)
    # 10–12 拍：日語也有——硬切兩部日語短片
    if n < B(11):
        return put_line(top_scrim(push(plate(28), (n - B(10)) / BEAT * .5)), phrase("ガチで", "真的、認真的", ja=True), 200, size=84)
    if n < B(12):
        return put_line(top_scrim(push(plate(26), (n - B(11)) / BEAT * .5)), phrase("めんどい", "好麻煩", ja=True), 200, size=84)
    # 12–13 拍：色帶把畫面換成 31 格影片牆
    wimg, (ox, oy, tw, th, gap) = wall()
    if n < B(13):
        t = (n - B(12)) / BEAT
        cuts = [oy + r * (th + gap) for r in range(4)] + [oy + 4 * (th + gap)]
        return fx.bands(push(plate(26), .5), wimg, t, cuts=cuts, order=[0, .25, .5, .75, 1, .6], lag=.5, blur=40, direction=[1, -1, 1, -1, 1, -1])
    # 13–19 拍：影片牆＋兩行依序（同一個位置）
    if n < B(19):
        t = (n - B(13)) / (B(19) - B(13))
        img = push(wimg, t, 1.0, 1.03)
        if n < B(16):
            return put_line(img, (("31 部 AI 短片", "zh", WHITE),), 190, arrive=B(13), frame=n, size=80, shadow=False)
        return put_line(img, (("英語", "zh", YELLOW), ("・", "zh", WHITE), ("日語", "zh", YELLOW), ("  流行口語", "zh", WHITE)), 190, arrive=B(16), frame=n, size=80, shadow=False)
    # 19–20 拍：鏡頭衝進《vibe check》那一格，再解析度切換成清楚的全畫面
    cx, cy = wall_tile_center(7)
    if n < B(20):
        t = ease((n - B(19)) / BEAT)
        base = push(wimg, 1, 1.0, 1.03)
        s = 1 + t * (W / tw - 1)
        m = np.float32([[s, 0, W / 2 - s * cx], [0, s, H / 2 - s * cy]])
        z = cv.warpAffine(base, m, (W, H), flags=cv.INTER_LINEAR, borderMode=cv.BORDER_CONSTANT, borderValue=NAVY)
        if t > .55:
            z = cv.GaussianBlur(z, (0, 0), 6 * (t - .55) / .45 + .1)
        return z
    if n < B(20.6):
        t = (n - B(20)) / (B(20.6) - B(20))
        z = cv.GaussianBlur(plate(8), (0, 0), 6)
        return fx.coarse_cut(z, plate(8), t, origin=(960, 540), cell=32, peak=.3)
    if n < B(24):
        t = (n - B(20.6)) / (B(24) - B(20.6))
        img = top_scrim(push(plate(8), t))
        if n < B(22.2):
            return put_line(img, phrase("vibe check", "確認大家的狀態"), 200, arrive=B(20.6), frame=n, size=84)
        return put_line(img, (("看一部短片，學一句道地口語", "zh", WHITE),), 200, arrive=B(22.2), frame=n, size=80)
    # 24–28 拍：快速換片，字停在同一條基線
    if n < B(28):
        k = (n - B(24)) // B(.5)
        i, en, zh, ja = RAPID[k]
        local = (n - B(24)) % B(.5) / B(.5)
        img = top_scrim(push(plate(i), local, 1.04, 1.0))
        return put_line(img, phrase(en, zh, ja), 200, size=84)
    # 28–30 拍：停在《eyes on me》
    if n < B(30):
        t = (n - B(28)) / B(2)
        img = top_scrim(push(plate(16), t, 1.0, 1.05))
        return put_line(img, phrase("eyes on me", "看這裡"), 200, arrive=B(28), frame=n, size=84)
    # 30–30.5 拍：裂縫打開，回到深藍色片名
    title = title_card(n)
    if n < B(30.5):
        t = (n - B(30)) / B(.5)
        a = put_line(top_scrim(push(plate(16), 1, 1.0, 1.05)), phrase("eyes on me", "看這裡"), 200, size=84)
        return fx.split(a, title, t, axis="x", pivot=.5, bend=.25, roll=.4)
    return title

def title_card(n):
    img = bg()
    # 背景：極淡的影片牆
    wimg, _ = wall()
    drift = min(1, max(0, (n - B(30.5)) / (B(34) - B(30.5))))  # 片名出現後背景慢慢退遠，最後 1.2 秒完全靜止
    img = cv.addWeighted(img, .86, push(wimg, ease(drift), 1.18, 1.10), .14, 0)
    arrive = B(30.4)
    img = put_line(img, (("AI 語言小劇場", "zh", WHITE),), 520, arrive=arrive, frame=n, size=128, weight=700, shadow=False)
    # 黃色底線由中間往兩邊畫開
    t = ease((n - arrive - 8) / 18)
    if t > 0:
        half = int(300 * t)
        img[568:576, W // 2 - half:W // 2 + half] = YELLOW
    img = put_line(img, (("AI Mini Theater", "en", YELLOW), ("   泰山高中英文科", "zh", (220, 226, 236))), 660, arrive=arrive + 22, frame=n, size=46, weight=500, shadow=False)
    img = put_line(img, (("31 部短片，都在英文科網站", "zh", (170, 180, 198)),), 760, arrive=arrive + 40, frame=n, size=36, weight=500, shadow=False)
    return img

# ---------- 輸出 ----------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--still", type=float)
    ap.add_argument("--out", default=os.path.join(HERE, "out", "silent.mp4"))
    ap.add_argument("--start", type=float, default=0)
    ap.add_argument("--end", type=float, default=TOTAL / FPS)
    a = ap.parse_args()
    os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
    if a.still is not None:
        cv.imwrite(os.path.join(HERE, "out", "still.png"), frame_at(round(a.still * FPS))[:, :, ::-1])
        return
    n0, n1 = round(a.start * FPS), min(TOTAL, round(a.end * FPS))
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-vf", "setsar=1,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
           "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", a.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for n in range(n0, n1):
        p.stdin.write(np.ascontiguousarray(frame_at(n)).tobytes())
        if n % 120 == 0:
            print(f"{n / FPS:5.1f}s", flush=True)
    p.stdin.close(); p.wait()
    print("done", a.out)

if __name__ == "__main__":
    main()
