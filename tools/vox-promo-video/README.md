# 泰山高中英文科 Vox 風格宣傳短片（Remotion）

60 秒、1920×1080，仿 Vox 解說影片的剪貼風格：米色紙張、撕紙照片、螢光筆、手寫註記、紅線地圖、底片顆粒。英文旁白（macOS Samantha）＋中英雙語字幕，音樂與音效都由程式合成。

## 分鏡
| 場景 | 旁白重點 | 畫面 |
|---|---|---|
| hook | AI 一秒翻譯，為什麼還要學英文？ | 翻譯 App 手機＋大標「still learn English?」 |
| answer | AI 是工具，你才是聲音 | 首頁主視覺撕紙照片＋AI = TOOL／YOU = VOICE |
| theater | AI 語言小劇場 31 部短片 | 影片拍立得牆＋數字 31＋no cap／vibe check 便利貼 |
| world | 6 所學校、4 個國家 | 太平洋地圖，從泰山拉紅線到夥伴學校 |
| teachers | 18 位老師與多元選修 | 18 張大頭照＋選修標籤 |
| results | 演講、單字比賽得獎 | 剪報＋金牌（不放學生姓名與海報） |
| outro | Speak. Create. Connect. | 校徽＋Find your voice.＋網站網址 |

## 製作流程
1. 改旁白／字幕：`src/lines.json`（`en` 是配音念的句子，`cap` 是字幕分段，英文要能拼回 `en`）
2. `npm run voice` 產生配音，影片長度自動跟著配音調整
3. `npm run music -- 64`、`npm run sfx` 合成音樂與音效；`npm run map` 重新產生地圖（`src/map.json`）
4. `npm run studio` 預覽；`npm run render` 輸出 `out/taishan-english-vox.mp4`

## 素材
- `public/assets/` 從 `english-promo-video/public/assets/` 複製：首頁主視覺、校徽、老師肖像（已獲同意公開）、AI 語言小劇場縮圖
- 得獎海報含學生全名，**不使用**；成果場景改用繪製的剪報與獎牌
- 地圖資料：world-atlas land-110m（與 exchange-globe 相同來源）
- `public/assets/`、`public/voice/`、`public/music/`、`public/sfx/`、`out/` 不進版控；`node_modules` 是指向 `~/.local-node-modules/english-promo-video/node_modules` 的捷徑
