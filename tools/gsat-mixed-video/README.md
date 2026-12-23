# 學測混合題解說影片（Remotion）

約 117 秒、1920×1080。紙張剪貼風（沿用 vox-promo-video 的元件）＋題型攻略卡的珊瑚色。中文旁白用 macOS「美佳」，英文句子用 Samantha；字幕依配音自動對時間；音樂與音效由程式合成。腳本見 `腳本.md`。

## 分鏡
| 場景 | 內容 |
|---|---|
| hook | 答案卷＋鉛筆 →「混合題 MIXED」印章 |
| overview | 47–50 題號／10 分／3 種：填充・多選・簡答 |
| fill | 答案在文章裡、不能照抄、要改字形 |
| q47 | 113 學測第 47 題：名詞前填形容詞，collectively 剪掉 -ly → collective |
| q48 | 第 48 題：both A and B 天平，adapt → adapting |
| multi | 選項分開判斷、兩件都對才選、選錯倒扣 |
| q50 | 第 50 題簡答：回文章找 predator → The presence of a predator |
| check | 寫完檢查：詞性・單複數・時態；字形沒改＝0 分 |
| outro | 找得到・改得對・寫得短＋校徽 |

## 製作流程
1. 改旁白：`src/lines.json`（每段標 zh／en，`t` 是字幕、`say` 是要念的字）
2. `npm run voice` 產生配音（`src/voice.json` 記每段開始時間，動畫與字幕會跟著調整）
3. `npm run music -- 118`、`npm run sfx`
4. `npm run studio` 預覽；`npm run render` 輸出 `out/gsat-mixed-guide.mp4`

## 素材與版權
- 例題出自大考中心 113 學年度學測英文混合題，畫面右上角標註出處；只引用題目句與文章短句
- `public/assets/logo.png` 從 vox-promo-video 複製；`public/`、`out/` 不進版控；`node_modules` 指向 `~/.local-node-modules/english-promo-video/node_modules`
