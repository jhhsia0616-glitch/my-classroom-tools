# my-classroom-tools — 我的班級工具總專案

## 對話開始時請先讀
進度與最近更動都在 Obsidian：`secondbrain/my-classroom-tools/工作筆記.md`

## 工作模式
- **加新工具**：對 Claude 說「我想做一個 XXX 工具」→ Claude 會建 `tools/<工具名>/` 子資料夾並引導製作
- **開始工作**：對 Claude 說「**開工**」→ 讀工作筆記、檢查 git 狀態、建議下一步
- **結束工作**：對 Claude 說「**收工**」→ 更新 Obsidian 工作筆記 + commit + push

## 工作桌 + 三個家
- 📋 GDrive 工作桌：`我的雲端硬碟/my-classroom-tools/`（自動跨電腦同步）
- 🐙 GitHub repo：`jhhsia0616-glitch/my-classroom-tools`（公開，網頁的家）
- 📘 Obsidian 駕駛艙：`secondbrain/my-classroom-tools/工作筆記.md`（想法的家）
- 🔥 Firebase 專案：`my-teaching-tools-f5536`（資料的家，Firestore 位於 asia-east1）

## Firestore 規則
- 規則檔：`firestore.rules`（白名單做法，預設全部禁止）
- 新工具需要資料庫時，在 `firestore.rules` 加對應集合的 match 區塊，再執行：
  `npx -y firebase-tools@latest deploy --only firestore:rules`

## 工具清單
（之後加新工具時會自動更新）
- `tools/english-promo-video/`：英文科 30 秒宣傳短片（Remotion 動畫，素材取自英文科網站，背景音樂程式合成）
- `tools/ai-hero-banner/`：英文科網站 AI 動態主視覺橫幅（神經網路粒子＋打字機標語，GitHub Pages 發佈後嵌入 Google 協作平台）
- `tools/daily-slang-card/`：每日一句流行口語翻轉卡（31 句對應 AI 語言小劇場，瀏覽器語音朗讀，GitHub Pages 發佈後嵌入網站）
- `tools/exchange-globe/`：國際交流 3D 地球儀（從泰山連線到美日韓澳 7 所夥伴學校，顯示距離與當地時間，學校資料在 SCHOOLS 陣列）
- `tools/teacher-sketch/`：師資陣容素描動畫（已從網站撤下，改用 teacher-cards；但 img/ 是名片牆的照片來源，不可刪；肖像已獲同意公開）
- `tools/theater-wall/`：AI 語言小劇場 3D 影片牆（coverflow 輪播 31 部影片，可篩選英／日語、點擊播放，嵌入網站）
- `tools/home-nav/`：首頁科技風互動導覽（6 張玻璃卡片＋粒子背景，取代原插畫圖卡；嵌入框不能切換整頁，連結一律新分頁開啟，資料在 CARDS 陣列）
- `tools/resource-wall/`：學習資源頁英語自學資源牆（本校 Easy test＋14 個免費網站分 4 類、篩選、隨機推薦，矮框改橫向滑動，資料在 RES 陣列）
- `tools/student-works/`：優異表現頁學生作品影片牆（沿用 theater-wall 版型，12 部：職場／成果短片＋歷屆 MV 大賽精選輯＋108 英文 MV 大賽，只標班級代號，資料在 VIDEOS 陣列）
- `tools/hall-of-fame/`：優異表現頁榮譽榜（聚光燈舞台＋金牌翻轉＋彩帶，獎項資料在 AWARDS 陣列，不含學生姓名）
- `tools/award-posters/`：優異表現頁得獎海報牆（取代協作平台上大小不一的海報圖；同尺寸深色框、說明列、點開放大；圖片在 img/，**學生姓名只能以「X○X」呈現（中間字遮住，老師 12/20 決定兩張海報一致）；原圖若是全名要先遮再放進來**，網站只寫班級；資料在 POSTERS 陣列，新的放最前面）
- `tools/vibe-check-video/`：AI 語言小劇場流行口語教學短片 vibe check（Remotion，macOS 語音配音、雙語字幕，台詞集中在 lines.json）
- `tools/vox-promo-video/`：英文科 60 秒 Vox 風格宣傳短片（Remotion 剪貼動畫、英文旁白＋雙語字幕、合成音效，旁白在 lines.json）
- `tools/teacher-cards/`：師資陣容名片牆（18 張翻面名片，背面列任教班級與開設選修，只用英文稱呼、照片沿用 teacher-sketch/img，資料在 T 陣列，換學期更新；一進來先看團體照 img/team.webp，滑過老師顯示名字、點了翻開那張名片，臉的位置在 FACES 陣列，換照片要重標；12/20 曾改成 3D 師資展廊，12/22 因有人覺得不妥已還原，**不要再改回展廊**）
- `tools/exam-type-cards/`：學習資源頁學測英文題型攻略卡（8 種題型 × 速覽／步驟／113 例題點開看答案／易錯點，例題出自大考中心 113 學測並標註出處，資料在 DECKS 陣列，文字稿在 文字稿.md）
- `tools/gsat-countdown/`：首頁學測倒數＋每日單字（倒數依大考中心公布日程，日期在 EVENTS 陣列，換年度要改；118 個高頻字在 words.js，依台灣日期每天輪替；發音是預錄的 Samantha 音檔 audio/<單字>.m4a，加字後要在 Mac 跑 scripts/make-audio.py）
- `tools/elective-map/`：學習資源頁英文科課程地圖（高一到高三分欄，校訂必修／多元選修／加深加廣必選／高三應用選修 12 門，點開看內容與評量，依 115 課程計畫書，資料在 COURSES 陣列，換學年更新）
- `tools/parallax-header/`：內頁 3D 分層頁首（校門照片用 Nano Banana 拆成天空／校舍校門塔／柵欄地面三層，大標題夾在天空與校門塔之間；滑鼠視差＋自動飄動；頁名用網址參數 ?zh=&en= 一個工具通用各頁）
- `tools/news-ticker/`：首頁最新消息跑馬燈（8 則：榮譽／學測倒數自動算天數／交流／新課／網站新功能，滑鼠移上去暫停、點了開新分頁，可設 until 到期自動下架，資料在 NEWS 陣列）
- `tools/greeting-card/`：首頁 3D 節慶賀卡（12/11 已從網站撤下，首頁位置改放 campus-english；明年要用再嵌回去。點開翻頁、紙雕聖誕樹、飄雪；中英日三語自動輪播可朗讀；依台灣日期自動換聖誕／跨年／新年祝福，祝福語在 MSG，過節後從網站撤下或改成下個節日）
- `tools/learning-paths/`：學習資源頁三條學習路徑卡片（職場英語／大學資源／多元學習；深色玻璃卡片，滑鼠移上去傾斜發光並展開說明，手機點一下展開；卡片高度跟嵌入框走；文字在 PATHS 陣列，照片放 img/career|university|diverse.webp）
- `tools/campus-english/`：首頁校園英文挑戰（嵌入網址加 ?mode=guide 直接開導覽員卡片；搭配學校 3D 校園導覽 tssh-campus-tour.pages.dev：聽力找地點／情境題／導覽員卡片，17 個處室的位置依該導覽整理，資料在 places.js；預錄 Samantha 音檔在 audio/，改句子後刪舊檔再跑 scripts/make-audio.py）
- `tools/english-news/`：時事英文主播台（TSSH English News：新聞台畫面＋英文字幕／中文切換＋重點單字卡；主播只在開場、結尾、每則第一句出現（**不做對嘴，照片對嘴不自然已放棄**），其他句子切全螢幕新聞畫面配旁白，畫面大字是 news.js 每句的 big/small；稿子**用自己的話改寫、老師審過才上線**，台灣新聞加 `local: true`（排前面、標籤 TAIWAN·類別、側欄分台灣／國際），每次「更新新聞」整批換 STORIES（台灣＋國際都要） 並刪舊音檔再跑 scripts/make-audio.py（news-quiz 會自動跟著換題）；主播 img/anchor.webp 是 AI 生成的 16:9 攝影棚照片，**不可用真實學生照片**）
- `tools/card-maker/`：學生英文賀卡編輯器（5 種場合：新年／春節／感謝／生日／交流，各 5 句自編祝福句＋中文、5 種程式畫的卡面；To／From／自己的話，canvas 即時預覽，存成 PNG（電腦下載、手機長按）；**不上傳不儲存**；場合與句子在 OCCASIONS、卡面在 THEMES；網址 ?o=thanks 可指定預設場合，沒指定就依日期自動挑：12/15–1/3 新年、1/4–元宵春節（LUNAR_END 換年度要改）、其他感謝；放在首頁，框約 1146×671；手機上框被縮到約 500×290 時只顯示卡片＋「開始做卡片（開新分頁）」按鈕）
- `tools/news-quiz/`：時事英文聽力小測驗（放在時事英文頁主播台下方；**題目直接讀 ../english-news/news.js 和 audio/ 自動產生，「更新新聞」後不用改這裡**；每回 5 題：聽句子選中文 ×3（答完才顯示新聞標題）、稿子裡原樣出現的重點單字挖空 ×2，同一回不重複用同一句；答完露出原句＋中文、單字自動發音，最後看成績與回顧；建議框 1146×520，手機矮框約 500×227 也放得下）
- `tools/gsat-mixed-video/`：學測混合題解說影片（Remotion，約 2 分鐘，紙張剪貼風＋珊瑚色；中文旁白美佳、英文句子 Samantha，旁白在 src/lines.json 分 zh／en 段，改完跑 npm run voice；例題用 113 學測 47／48／50 題並標出處；腳本在 腳本.md；輸出 out/gsat-mixed-guide.mp4 不進版控）
- `tools/theater-trailer/`：AI 語言小劇場 18 秒預告（**Cinetic Studio skill 試做**，skill 裝在 `.claude/skills/cinetic-studio/`、Python 環境在 `~/.local-venvs/cinetic`（換電腦要重裝，見 README）；Python＋Skia＋Cinetic fx.py 合成、music.py 程式合成配樂；縮圖用 vox-promo-video 的 yt/；輸出 out/theater-trailer.mp4 不進版控）
- `tools/news-open/`：TSSH English News 開播片頭（Cinetic Studio，9.75 秒；台灣置中點陣地圖＋光線 → 新聞類別字帶 → 收成台標；原創設計不模仿電視台；類別與城市通用，更新新聞不用重做；music.py 合成配樂；輸出 out/news-open.mp4 不進版控；網頁版壓成 english-news/intro.mp4（1280×720 30fps 約 1.5 MB），主播台按「開始播報」先播片頭、可略過，重做片頭後要重新壓這個檔）
- `tools/campus-promo/`：泰山高中 30 秒宣傳動畫（老師在 Threads 看到城市宣傳動畫想做學校版；原創描邊插畫風，Python＋Skia 程式繪製，10 景飛過校園 → 小元素拼校徽＋「誠正勤樸」；力行樓立牌的制服男女當導覽角色；160 BPM 動感配樂（music.py 合成）、畫面對拍跳動；每景中英對照簡介字幕在 film.py 的 CAPTIONS（老師 12/24 審過，對照表 字幕.md）；**參考照片在 out/ref/ 有學生入鏡、不進版控**；輸出 out/campus-promo.mp4 不進版控）
- `tools/word-planet/`：時事英文頁 3D 單字星球（老師 12/28 嵌在時事英文區，非原先規劃的學習資源頁）（發光星球＋光環，學測 118 字繞球面轉、依詞性上色，桌機分 3 顆／矮框分 4 顆星球；探索：拖曳旋轉、點字轉到正面看中文例句＋發音；聽音挑戰 10 題：聽發音在星球上找字，答對 +10、看中文提示 +5；**單字和音檔直接讀 ../gsat-countdown/words.js 與 audio/，加字只改那邊**）
- `tools/essay-compare/`：學測作文「原稿 vs 修改後」對照（老師在 Threads 看到日式對照儀表板想做；深綠＋米色明體版面，分頁：全部／文法／拼字・用字／句子／內容／寫得好，換分頁換大標題結論，點畫線處兩欄同步捲到同一處、底部顯示說明；原則是**只改錯、保留學生想法**，內容修改只為呼應題目；資料在 essays.js 的 ESSAYS 陣列（片段格式見檔頭註解），**學生作品一律匿名：不放姓名、班級、座號、原卷照片**；手機矮框改單欄切換）
- `tools/retirement-countdown/`：同事退休倒數鐘（2027-02-01 台灣時間零點到期，書桌鬧鐘＋海景，附分享到 LINE／複製連結；時間到自動變「退休快樂」＋彩帶；標題、日期、每日一句在 index.html 的 TITLE／TARGET／LINES；LINE 預覽圖 og.png 是用 `index.html?og` 以 1200×630 截圖，改標題後要重截，head 的 og 標籤也要改；**公開網頁，稱呼只用老師指定的「Vanessa 老師」，不放全名、校名**）
- `tools/retirement-countdown-geo/`：同事退休倒數鐘地理版（啟文老師，2027-02-01 到期；功能同 retirement-countdown，畫面換成玉山山頂的地球儀，一分鐘轉一圈；地圖輪廓在 land.js（Natural Earth 公有領域）＋ d3-geo；改標題、重截 og.png 的做法相同；**公開網頁，不放全名、校名**）
- `tools/library-3d/`：圖資大樓 3D 穿越影片（three.js 白模，量體依 2008 設計圖推估、明志路立面依老師照片；「打開三樓」看圖書館（櫃台、鋼梯、玻璃書庫，依老師照片推估）、「打開五樓」看英語情境教室 E 室；「播放導覽」48 秒鏡頭＋中英字幕（KEYS／TOUR，分鏡.md），export.py 用無頭 Chrome 逐格輸出、music.py 合成 120 BPM 配樂；**設計圖與建築師照片只當參考不進 repo；教室照片不能有學生**；輸出 out/ 不進版控）
- `papermorph-books/`（**不進版控**）：用 Papermorph skill（`/papermorph`，裝在 `.claude/skills/papermorph/`）把課本 PDF 做成動畫課；課本有版權、只給班上用，整個資料夾和 `*.pdf` 都 gitignore；目前有 `kyoto-l05`（L5 Kyoto，金閣寺段已定稿，其他段在 `books/kyoto-l05/chapters.md`）；預覽從 repo 根目錄跑 `python3 .claude/skills/papermorph/scripts/serve.py 8765 papermorph-books/site`

## 工作注意事項
- 學生資料一律去識別化（只用座號 + 班級代號）
- 這是公開 repo：不可 commit 任何金鑰、token、學生個資
- commit 訊息要寫清楚做了什麼 + 為什麼
- 回應一律使用繁體中文
