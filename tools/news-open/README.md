# TSSH English News 開播片頭（Cinetic Studio）

1920×1080、60fps、9.75 秒，用 Cinetic Studio 的方法與 `fx.py` 合成工具製作（Python＋Skia＋NumPy/OpenCV）。原創設計：沿用主播台的深藍、紅色 LIVE、金色 ENGLISH，不模仿任何電視台的標誌或片頭。

## 一條視覺規則：從台灣出發的光
| 拍（120 BPM） | 畫面 | 手法 |
|---|---|---|
| 0–4.8 | 台灣紅色脈衝；點陣世界地圖從台灣往外亮起，光線射向東京、首爾、雪梨、新加坡、倫敦、紐約、奈洛比、舊金山 | 依距離推進的亮邊＋光線 |
| 4.8–5.4 | 地圖用橫向色帶交換成新聞類別字帶 | Moving bands（`fx.bands`） |
| 5.4–10 | 字帶反向流動，中央紅色通訊條換字：TAIWAN → THE WORLD → IN ENGLISH | 同一基線換字＋對焦 |
| 10–13 | 所有字帶往中線收攏成一道光 | 收攏＋光暈 |
| 13– | 光線下移變成台標底線：LIVE ／ TSSH ENGLISH NEWS ／ 時事英文主播台 · TODAY'S TOP STORIES；玻璃光澤掃過；最後 1.2 秒靜止 | Focus＋光澤 |

類別字帶與城市都是通用的，**更新新聞不用重做片頭**。

## 製作
```sh
P=~/.local-venvs/cinetic/bin/python
curl -sL https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json -o out/cache/land-110m.json   # 第一次要下載地圖資料
$P music.py && $P film.py
ffmpeg -i out/silent.mp4 -i out/score.wav -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 256k -shortest out/news-open.mp4
```
- 配樂 music.py 程式合成（D 小調脈動、定音鼓、銅管，台標落下轉 D 大調），無第三方錄音
- Cinetic 檢查：`tempo.py` 抓出第一版台標停太久（10.5 → 9.75 秒）；`review.py --web` 無錯誤，−15.2 LUFS／−1.1 dBTP
- 地圖資料：world-atlas land-110m（與 exchange-globe、vox-promo-video 相同來源）；`out/` 不進版控
