# 泰山高中宣傳動畫

30 秒、1920×1080、60fps 的學校宣傳動畫：鏡頭飛過校園 9 個地點，最後由小元素拼出校徽與校名。原創描邊插畫風，畫面全部由程式（Python＋Skia）繪製，照片只當參考。用途：英文科網站、學校活動播放（橫式）。

## 檔案
- `分鏡.md`：10 景分鏡（老師 12/24 確認）
- `film.py`：動畫主程式（各景 `scene1`～`scene10`、過場在 `_frame`）
- `lib.py`：畫筆（抖動描邊 `wob`、錯位填色 `shape`、鏡頭 `cam`、校徽 `emblem`、緩動）
- `characters.py`：導覽角色（力行樓前的制服男女立牌，簡化重畫）
- `music.py`：程式合成配樂（C 大調 160 BPM 動感舞曲（四拍大鼓、八度跳低音、木琴旋律），轉場音效對齊畫面），無第三方錄音
- `style.py`：第一版風格樣張

## 製作
```sh
P=~/.local-venvs/cinetic/bin/python
$P music.py && $P film.py
cd out && ffmpeg -i silent.mp4 -i score.wav -map 0:v -map 1:a -c:v copy \
  -af loudnorm=I=-15:TP=-2:LRA=11 -ar 48000 -c:a aac -b:a 256k -shortest campus-promo.mp4
```
- 試片：`film.py --upto 9`（只算前 9 秒 → out/proof.mp4）；單張：`film.py --still 10.5 22`
- 環境同 theater-trailer（`~/.local-venvs/cinetic`）

## 注意
- `out/`（含成品、`out/ref/` 參考照片）不進版控：參考照片有學生入鏡、校徽原圖也只放這裡
- 影片裡的人物都畫成簡化小人影，不會認出是誰
- 導覽角色取自學校的人形立牌；若不是學校自有的設計，公開前要確認授權
- 畫面上的字：鐘塔校名、力行樓、日新樓、圖資大樓、「當工業4.0遇上人工智慧」看板、地圖牆「泰山蒼翠 山川育賢良／瀛漢綿長 豪情滿山岡」、立方體「人文 科技 創意 誠正勤樸」、結尾「誠正勤樸」
- Cinetic 檢查：review.py `--web` 無錯誤，−15 LUFS 左右／峰值約 −1.3 dBTP（loudnorm 用 TP=-2）

## 躍動感（12/24 老師要求「像桃園一樣有躍動感」）
- 畫面跟 160 BPM 配樂對拍：每拍整個畫面輕跳一下（`_frame` 的 `BEAT`），每景開場彈跳登場，每小節邊緣蹦出彩色星星（`sparkles`）
- 每景 3 秒 = 8 拍 = 2 小節，換景剛好落在小節線上；結尾校徽在 28.5 秒（第 76 拍）拼好，配大和弦
