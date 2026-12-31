"""把 index.html 的「播放導覽」逐格輸出成影片畫面（無頭 Chrome＋軟體 WebGL）。
每格存成 ~/.cache/library-3d-frames/00000.png（不放雲端硬碟），已存在的格會跳過，所以中斷了重跑就能接著做；卡住的格會重開瀏覽器重試。
先在 repo 根目錄開 `python3 -m http.server 8792`，再跑：
  ~/.local-venvs/cinetic/bin/python export.py          # 全片 → out/frames.mp4（無聲）
  ~/.local-venvs/cinetic/bin/python export.py 20 24    # 只輸出 20–24 秒試看 → out/proof.mp4
需要：pip install playwright（用電腦裡的 Google Chrome，不用另外下載瀏覽器）
"""
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
FPS, W, H, LEN = 30, 1920, 1080, 48
full = len(sys.argv) < 2
t0 = 0 if full else float(sys.argv[1])
t1 = LEN if full or len(sys.argv) < 3 else float(sys.argv[2])
PNG = os.path.expanduser("~/.cache/library-3d-frames"); os.makedirs(PNG, exist_ok=True)   # 放雲端硬碟外，免得上千張圖被同步
n0, n1 = round(t0 * FPS), round(t1 * FPS)
todo = [i for i in range(n0, n1) if not os.path.exists(os.path.join(PNG, f"{i:05d}.png"))]
ARGS = ["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--ignore-gpu-blocklist"]

with sync_playwright() as p:
    def open_page(tries=5):
      for k in range(tries):
        try: return _open()
        except Exception as e: print("開頁失敗，重試", k + 1, str(e)[:60], flush=True); time.sleep(3)
      raise SystemExit("瀏覽器一直開不起來")
    def _open():
        b = p.chromium.launch(channel="chrome", headless=True, args=ARGS)
        pg = b.new_page(viewport={"width": W, "height": H})
        pg.goto("http://127.0.0.1:8792/tools/library-3d/?export")
        pg.wait_for_function("typeof window.renderAt === 'function'", timeout=60000)
        pg.wait_for_timeout(1500)
        return b, pg
    b, pg = open_page(); start = time.time(); done = 0
    while todo:
        i = todo[0]
        try:
            pg.evaluate(f"renderAt({i / FPS})")
            pg.screenshot(path=os.path.join(PNG, f"{i:05d}.png"), timeout=60000)
            todo.pop(0); done += 1
            if done % 80 == 0: b.close(); b, pg = open_page()   # 軟體 WebGL 跑久會卡，定期重開
            if done % 60 == 0: print(f"{i / FPS:5.1f}s  {(time.time() - start) / done:.2f}s/格  剩 {len(todo)} 格", flush=True)
        except Exception as e:
            print("重開瀏覽器：", i, str(e)[:80], flush=True)
            try: b.close()
            except Exception: pass
            b, pg = open_page()
    b.close()

out = os.path.join(HERE, "out", "frames.mp4" if full else "proof.mp4")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-start_number", str(n0), "-i", os.path.join(PNG, "%05d.png"),
                "-frames:v", str(n1 - n0), "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p",
                "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", out], check=True)
print("完成", out)
