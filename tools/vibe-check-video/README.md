# vibe check 教學短片（AI 語言小劇場・流行口語）

Remotion 製作的 72 秒橫式（1920×1080）教學短片，風格仿英文科網站的 AI 語言小劇場：左上節目標籤、底部黃英白中雙語字幕。

## 結構
| 段落 | 內容 |
|---|---|
| 片頭 | English TSSH × vibe check |
| 情境短劇 | 小考前，老師做 vibe check，學生緊張 → 聽音樂 → PASSED |
| 意思解說 | vibe（感覺）+ check（檢查）＝ 確認大家心情／氣氛 |
| 實用例句 | 3 種用法（確認狀態、評價地方、形容人） |
| 使用小提醒 | 口語 vs 正式（How is everyone feeling?） |
| 考考你 | 二選一 + 倒數 3 秒 + 公布答案 |
| 片尾 | 今日重點 + 下集見 |

## 製作流程
1. 改台詞：編輯 `src/lines.json`
2. `npm run voice` — 用 macOS 內建語音產生配音，影片長度自動跟著配音調整
3. `npm run music -- 75` — 合成背景音樂（秒數 ≥ 影片長度）
4. `npm run studio` 預覽；`npm run render` 輸出 `out/vibe-check.mp4`

## 人物素材
- 老師：網站上的老師素描肖像（`public/assets/teacher.jpg`）
- 學生：依去識別化原則使用插畫人物 + 座號。若取得學生與家長同意，可在 `src/scenes/ui.tsx` 的 `CHARACTERS` 把 `photo` 改成照片路徑
- `public/assets/`、配音、音樂、輸出影片都不進 git（公開 repo）

## 做下一集
複製整個資料夾，改 `lines.json` 的台詞與 `ShowBadge`、片頭／片尾的片語文字即可。
