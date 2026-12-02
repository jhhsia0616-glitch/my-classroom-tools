# 泰山高中英文科宣傳短片（Remotion）

30 秒、1920×1080 的英文科宣傳動畫，素材取自英文科 Google 協作平台網站。

## 場景
| 秒數 | 場景 | 檔案 |
|---|---|---|
| 0–5 | 開場：頁首照片＋科名＋標語 | `src/scenes/IntroScene.tsx` |
| 5–12 | AI 語言小劇場：影片縮圖牆＋口語字卡 | `src/scenes/TheaterScene.tsx` |
| 12–18 | 師資陣容：18 張頭像翻牌 | `src/scenes/TeachersScene.tsx` |
| 18–24 | 優異表現：得獎海報＋金色亮片 | `src/scenes/AwardsScene.tsx` |
| 24–30 | 學習資源快閃＋片尾 | `src/scenes/OutroScene.tsx` |

## 常用指令
```bash
npm install          # 第一次使用
npm run music        # 重新合成背景音樂 → public/music/bgm.wav
npm run studio       # 在瀏覽器即時預覽、拖時間軸
npm run render       # 輸出 out/taishan-english-promo.mp4
```

## 注意
- `public/assets/`（含學生照片與姓名）、`public/music/`、`out/` 都不進版控，只留在 GDrive 工作桌。
- 素材需重新下載時，來源是英文科網站各頁圖片與 AI 語言小劇場的 YouTube 縮圖。
- `node_modules` 是指向本機 `~/.local-node-modules/english-promo-video/node_modules` 的捷徑，避免雲端硬碟同步上萬個小檔；換電腦時刪掉捷徑重新 `npm install` 即可。
- Remotion 授權：非營利組織（公立學校）適用免費授權。
