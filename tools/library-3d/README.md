# 圖資大樓 3D 穿越影片 library-3d

泰山高中圖書資訊大樓的 3D 白模，一路飛進五樓英文科的英語情境教室。網頁可以互動（整棟／打開三樓／打開五樓／自動旋轉／播放導覽），也能逐格輸出成 MP4。

- 量體依 2008 年設計圖（台灣建築 Vol.148）推估比例，明志路立面照老師拍的照片重做。**設計圖和建築師事務所的照片只當建模參考，不放進 repo、不放進影片。**
- 分鏡與中英字幕：`分鏡.md`；程式裡的鏡頭路線在 `index.html` 的 `KEYS`、字幕在 `TOUR`、三樓、五樓掀開的時段在 `OPEN3`、`OPEN`。
- 情境教室是 `ROOMS.E`（5F 平面的 E 室）；裡面的桌椅、螢幕目前是方塊，等教室照片再細修（照片不能有學生）。

## 輸出影片
```bash
# 1. repo 根目錄開本機伺服器
python3 -m http.server 8792
# 2. 逐格輸出畫面（無頭 Chrome，約 10 分鐘）→ out/frames.mp4
~/.local-venvs/cinetic/bin/python export.py   # 中斷了再跑一次會接著做
# 3. 合成配樂 → out/score.wav
~/.local-venvs/cinetic/bin/python music.py
# 4. 合併、調音量 → out/library-3d.mp4
ffmpeg -y -i out/frames.mp4 -i out/score.wav -c:v copy -af loudnorm=I=-15:TP=-2 -c:a aac -b:a 192k -shortest out/library-3d.mp4
```
`export.py 20 24` 可只輸出一小段試看。需要 `pip install playwright`（用電腦裡的 Google Chrome）。`out/` 不進版控。
