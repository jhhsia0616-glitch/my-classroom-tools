# AI 語言小劇場 18 秒預告（Cinetic Studio 試做）

1920×1080、60fps、18.1 秒。用 Cinetic Studio skill（`.claude/skills/cinetic-studio/`，只在本機、不進版控）的導演方法與合成工具 `fx.py` 製作：Python＋Skia 排字、NumPy／OpenCV 合成，直接把畫面送進 ffmpeg 編碼。

## 一條視覺規則
畫面上永遠只有「一行字」可讀，那一行字就是通往短片的門：片語在流動的縮圖中間出現 → 那一行裂開進入影片 → 同一條基線換片語（解析度切換、橫向色帶交換、硬切）→ 31 格影片牆 → 衝進其中一格 → 快速換 8 部 → 裂開回到片名。

## 分鏡（120 BPM，1 拍 = 0.5 秒）
| 拍 | 畫面 | Cinetic 手法 |
|---|---|---|
| 0–4 | 兩排縮圖往反方向流過，中間「no cap · 不騙你」 | Passing images＋Focus |
| 4–4.4 | 那一行字裂開，進入《No cap!》 | Open a seam（`fx.split`） |
| 6.5–7.1 | 換成《Let him cook!》 | Resolution cut（`fx.coarse_cut`） |
| 8–8.6 | 換成《You're killing it!》 | Moving bands（`fx.bands`） |
| 10–12 | 日語《ガチで》《めんどい》硬切 | 硬切對拍 |
| 12–19 | 色帶組成 31 格影片牆：31 部 AI 短片 → 英語・日語 流行口語 | Moving bands |
| 19–24 | 衝進《vibe check》那格 → 看一部短片，學一句道地口語 | 推近＋Resolution cut |
| 24–28 | 每半拍換一部（8 部），字停在同一條基線 | 快切 |
| 28–30.5 | 停在《eyes on me》→ 裂開 | Open a seam |
| 30.5– | 片名「AI 語言小劇場」，最後 1.2 秒靜止 | Focus |

## 製作與檢查
```sh
P=~/.local-venvs/cinetic/bin/python   # Python 3.12＋numpy scipy skia-python uharfbuzz opencv-python-headless pillow
$P music.py                            # 合成配樂與音效 → out/score.wav（不用第三方錄音）
$P film.py                             # 畫面 → out/silent.mp4（--still 秒數 可輸出單張）
ffmpeg -i out/silent.mp4 -i out/score.wav -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 256k -shortest out/theater-trailer.mp4
```
- 節奏檢查 `tempo.py`：第一版片名靜止近 4 秒被標出來，已縮短
- 交付檢查 `review.py --web`：Rec.709 色彩標記、像素比、AAC 48k 立體聲、−15.2 LUFS／−1.3 dBTP，無錯誤

## 素材
- 縮圖：`tools/vox-promo-video/public/assets/yt/v01–v31.jpg`（AI 語言小劇場影片封面，老師肖像已獲同意公開）
- 片語與中文：theater-wall 的 VIDEOS 陣列
- 配樂、音效：music.py 程式合成
- `out/` 不進版控
