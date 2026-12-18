// 時事英文主播台的新聞稿。每次「更新新聞」就整批換掉 STORIES。
// big / small：旁白時全螢幕新聞畫面上的大字和說明（每則第一句是主播鏡頭，不用寫）
// local: true 是台灣新聞（排在前面，標籤顯示 TAIWAN · 類別，側欄分「台灣／國際」兩組）
// 規則：用自己的話改寫（不照抄報導）、高中程度、每則 5–6 句；sents 每句會錄成 audio/<id>-<n>.m4a
// 改了句子要刪掉對應音檔，再在 Mac 跑 python3 scripts/make-audio.py
const EDITION = { date: "2026-12-18", label: "Dec 18, 2026" };

const INTRO = { en: "Good day, and welcome to TSSH English News. Here are today's top stories from Taiwan and around the world.", zh: "大家好，歡迎收看泰山英文新聞。以下是今天的台灣與國際重點新聞。" };
const OUTRO = { en: "That's all for today. Keep learning, and see you next time.", zh: "今天的新聞就到這裡。持續學習，我們下次見。" };

const STORIES = [
  {
    id: "b5", tag: "SPORTS", icon: "⚾", local: true,
    title: "Taiwan Wins Its First Baseball5 World Cup",
    zh: "台灣首度奪下五人制棒球世界盃冠軍",
    date: "Dec 14, 2026",
    sents: [
      { en: "Taiwan's national team has won the Baseball5 World Cup for the first time.", zh: "台灣代表隊首度贏得五人制棒球世界盃冠軍。" },
      { en: "Baseball5 is a fast and simple kind of baseball, and boys and girls play on the same team.", zh: "五人制棒球是一種快速又簡單的棒球，男生女生同隊比賽。", big: "⚾ BASEBALL5", small: "mixed teams · five players on the field" },
      { en: "There are no bats and no pitchers, so players hit a rubber ball with their hands.", zh: "比賽沒有球棒也沒有投手，球員用手擊打橡膠球。", big: "NO BATS ✋", small: "hit the ball with your hand" },
      { en: "In the final in Puerto Rico, Taiwan played Cuba, the champion of the last two World Cups.", zh: "在波多黎各的決賽中，台灣對上連續兩屆冠軍古巴。", big: "🇹🇼 vs 🇨🇺", small: "the final in San Juan, Puerto Rico" },
      { en: "Taiwan lost the first set, but made a great comeback and won the next two.", zh: "台灣輸掉第一局，但漂亮地反敗為勝，拿下接下來的兩局。", big: "1–7 → 8–1 → 11–6", small: "a comeback win" },
      { en: "The team won all seven of its games, beating its best result of third place in 2022.", zh: "台灣隊七戰全勝，超越 2022 年第三名的最佳紀錄。", big: "7 WINS, 0 LOSSES", small: "best before: third place in 2022" }
    ],
    words: [
      { w: "champion", pos: "n.", zh: "冠軍", ex: "She became the national tennis champion at seventeen." },
      { w: "final", pos: "n.", zh: "決賽", ex: "Our class made it to the basketball final." },
      { w: "comeback", pos: "n.", zh: "反敗為勝；東山再起", ex: "The team made an amazing comeback in the second half." },
      { w: "result", pos: "n.", zh: "成績；結果", ex: "I was happy with my test result." }
    ],
    src: "CNA (Focus Taiwan) / WBSC"
  },
  {
    id: "reading", tag: "EDUCATION", icon: "📚", local: true,
    title: "Experts: Read One Hour a Day, Scroll Less",
    zh: "專家呼籲每天閱讀一小時、少滑短影音",
    date: "Dec 14, 2026",
    sents: [
      { en: "Experts in Taiwan are encouraging children to read for at least one hour every day.", zh: "台灣的專家鼓勵孩子每天至少閱讀一小時。" },
      { en: "They warn that watching too many short videos can make it harder to focus and learn.", zh: "他們警告，看太多短影音會讓人更難專注和學習。", big: "📱 SHORT VIDEOS", small: "can hurt focus and learning" },
      { en: "Too much screen time may also hurt sleep and make people more likely to become addicted.", zh: "螢幕時間太長也可能影響睡眠，並讓人更容易上癮。", big: "😴 LESS SLEEP", small: "and a higher risk of screen addiction" },
      { en: "A morning reading program led by National Central University now takes place in more than 2,400 schools.", zh: "由中央大學推動的晨讀活動，目前已在超過兩千四百所學校進行。", big: "2,400+ SCHOOLS", small: "in the morning reading program" },
      { en: "The goal is thirty minutes of reading at school and another thirty minutes at home.", zh: "目標是在學校閱讀三十分鐘，在家再讀三十分鐘。", big: "30 + 30 MIN", small: "at school + at home" },
      { en: "Experts say reading helps students think for themselves, instead of letting AI do the thinking.", zh: "專家說，閱讀能幫助學生獨立思考，而不是讓 AI 代替自己思考。", big: "🧠 THINK FOR YOURSELF", small: "read first, then use AI wisely" }
    ],
    words: [
      { w: "encourage", pos: "v.", zh: "鼓勵", ex: "My teacher encouraged me to join the speech contest." },
      { w: "focus", pos: "v.", zh: "專心；集中注意力", ex: "Put your phone away so you can focus." },
      { w: "addicted", pos: "adj.", zh: "上癮的", ex: "He is addicted to mobile games." },
      { w: "goal", pos: "n.", zh: "目標", ex: "My goal is to read one book every month." }
    ],
    src: "CNA (Focus Taiwan) / National Central University"
  },
  {
    id: "croc", tag: "SCIENCE", icon: "🐊", local: true,
    title: "Tainan Fossil May Be the Oldest Saltwater Crocodile",
    zh: "台南化石可能是全球最古老的鹹水鱷紀錄",
    date: "Dec 16, 2026",
    sents: [
      { en: "Scientists say a fossil found in Tainan may belong to the oldest saltwater crocodile ever found.", zh: "科學家表示，在台南發現的一塊化石，可能屬於目前發現過最古老的鹹水鱷。" },
      { en: "The fossil is part of a jawbone, and it is between four hundred thousand and eight hundred thousand years old.", zh: "這塊化石是一段顎骨，年代在四十萬到八十萬年前之間。", big: "400,000–800,000", small: "years old" },
      { en: "A collector found it and gave it to the Zuojhen Fossil Park in Tainan.", zh: "一位收藏家發現它，並捐給台南的左鎮化石園區。", big: "🦴 ZUOJHEN", small: "Tainan's fossil park" },
      { en: "A team from National Taiwan University used 3D scans to compare it with other crocodiles.", zh: "台灣大學的研究團隊用 3D 掃描，把它和其他鱷魚做比較。", big: "3D SCANS", small: "compared with living and fossil crocodiles" },
      { en: "Before this, the oldest known saltwater crocodile fossil came from Australia and was less than fifty thousand years old.", zh: "在這之前，已知最古老的鹹水鱷化石來自澳洲，年代不到五萬年。", big: "🇦🇺 < 50,000 YEARS", small: "the old record, from Australia" },
      { en: "There are no wild crocodiles in Taiwan today, so scientists want to know why they disappeared.", zh: "台灣現在沒有野生鱷魚，所以科學家想知道牠們為什麼消失了。", big: "WHY DID THEY DISAPPEAR?", small: "no wild crocodiles in Taiwan today" }
    ],
    words: [
      { w: "fossil", pos: "n.", zh: "化石", ex: "We saw dinosaur fossils at the museum." },
      { w: "collector", pos: "n.", zh: "收藏家", ex: "My uncle is a stamp collector." },
      { w: "compare", pos: "v.", zh: "比較", ex: "Compare the two pictures and find the differences." },
      { w: "disappear", pos: "v.", zh: "消失", ex: "The sun disappeared behind the clouds." }
    ],
    src: "CNA (Focus Taiwan) / Royal Society Open Science"
  },
  {
    id: "roman", tag: "SPACE", icon: "🔭",
    title: "New Space Telescope Sends Back First Pictures",
    zh: "新太空望遠鏡傳回首批影像",
    date: "Dec 7, 2026",
    sents: [
      { en: "NASA has released the first pictures from its new Nancy Grace Roman Space Telescope.", zh: "美國太空總署公布了新的南西．葛蕾絲．羅曼太空望遠鏡的首批影像。" },
      { en: "The telescope went into space about three months ago.", zh: "這座望遠鏡大約三個月前升空。", big: "3 MONTHS", small: "in space so far" },
      { en: "Its camera can see an area of sky about one hundred times wider than the Hubble telescope can.", zh: "它的相機能看到的天空範圍，大約是哈伯望遠鏡的一百倍寬。", big: "100×", small: "wider view than Hubble" },
      { en: "The seven images show bright clouds of gas, the center of our galaxy, and groups of faraway galaxies.", zh: "這七張影像拍到明亮的氣體雲、銀河系中心，以及遙遠的星系團。", big: "7 IMAGES", small: "gas clouds · our galaxy's center · faraway galaxies" },
      { en: "The largest picture is made of more than ten billion pixels.", zh: "最大的一張影像超過一百億畫素。", big: "10 BILLION+", small: "pixels in the largest picture" },
      { en: "Scientists say the photos prove the telescope is working well, and its main science work will begin next month.", zh: "科學家表示，這些照片證明望遠鏡運作良好，主要的科學任務下個月就會開始。", big: "NEXT MONTH", small: "main science work begins" }
    ],
    words: [
      { w: "telescope", pos: "n.", zh: "望遠鏡", ex: "The telescope can see very distant stars." },
      { w: "release", pos: "v.", zh: "公布；發表", ex: "NASA released the photos on Monday." },
      { w: "galaxy", pos: "n.", zh: "星系", ex: "Our galaxy is called the Milky Way." },
      { w: "pixel", pos: "n.", zh: "畫素", ex: "A phone camera has millions of pixels." }
    ],
    src: "NASA / Sky at Night Magazine"
  },
  {
    id: "elnino", tag: "CLIMATE", icon: "🌊",
    title: "Scientists Warn of a Possible \"Super El Niño\"",
    zh: "科學家警告可能出現「超級聖嬰」",
    date: "Nov–Dec 2026",
    sents: [
      { en: "Scientists are watching a strong El Niño in the Pacific Ocean.", zh: "科學家正在觀察太平洋上一個強烈的聖嬰現象。" },
      { en: "During El Niño, the ocean near the equator becomes warmer than usual.", zh: "聖嬰現象發生時，赤道附近的海水會比平常溫暖。", big: "WARMER OCEAN", small: "near the equator" },
      { en: "NASA researchers say this year's event grew very quickly.", zh: "美國太空總署的研究人員說，今年這次增強得非常快。", big: "GREW QUICKLY", small: "this year's El Niño" },
      { en: "Satellite data shows it looks a lot like the famous El Niño of 1997 and 1998.", zh: "衛星資料顯示，它和 1997 到 1998 年那次著名的聖嬰現象非常相似。", big: "1997–98", small: "looks a lot like this famous El Niño" },
      { en: "That event brought heavy rain to some places and dry weather to others.", zh: "那一次讓某些地方下大雨，其他地方則變得乾旱。", big: "☔ RAIN  ·  ☀️ DRY", small: "different effects in different places" },
      { en: "Experts say it could affect weather around the world well into next year.", zh: "專家表示，它可能影響全球天氣直到明年。", big: "INTO NEXT YEAR", small: "weather around the world" }
    ],
    words: [
      { w: "equator", pos: "n.", zh: "赤道", ex: "Countries near the equator are hot all year." },
      { w: "satellite", pos: "n.", zh: "人造衛星", ex: "Satellites help us forecast the weather." },
      { w: "affect", pos: "v.", zh: "影響", ex: "Lack of sleep can affect your grades." },
      { w: "warn", pos: "v.", zh: "警告", ex: "Doctors warn people not to eat too much sugar." }
    ],
    src: "NASA Earth Observatory / ScienceDaily"
  },
  {
    id: "carbon", tag: "ENVIRONMENT", icon: "🌍",
    title: "Fossil Fuel Emissions Dip, but Total CO₂ Hits a Record",
    zh: "化石燃料排放略降，二氧化碳總量卻創新高",
    date: "Nov 2026",
    sents: [
      { en: "A new report says carbon dioxide from fossil fuels may fall slightly this year.", zh: "一份新報告指出，今年來自化石燃料的二氧化碳可能會略為下降。" },
      { en: "The drop is small, only about zero point four percent.", zh: "降幅很小，只有大約百分之零點四。", big: "−0.4%", small: "fossil fuel CO₂ this year" },
      { en: "The main reason is that people around the world used less oil.", zh: "主要原因是全球的石油用量減少了。", big: "LESS OIL", small: "the main reason for the drop" },
      { en: "However, fires and the cutting of forests released more carbon than before.", zh: "然而，森林火災和砍伐森林釋放出比以前更多的碳。", big: "🔥 FIRES + 🌲 FOREST LOSS", small: "released more carbon than before" },
      { en: "Because of this, total emissions are expected to reach a new record.", zh: "因此，總排放量預計將創下新紀錄。", big: "NEW RECORD", small: "total CO₂ emissions" },
      { en: "Scientists say protecting forests is just as important as using less fuel.", zh: "科學家說，保護森林和少用燃料一樣重要。", big: "🌳 PROTECT FORESTS", small: "as important as using less fuel" }
    ],
    words: [
      { w: "emission", pos: "n.", zh: "排放（量）", ex: "Cars produce a lot of emissions." },
      { w: "fossil fuel", pos: "n.", zh: "化石燃料", ex: "Coal and oil are fossil fuels." },
      { w: "record", pos: "n.", zh: "紀錄", ex: "This summer set a new heat record." },
      { w: "protect", pos: "v.", zh: "保護", ex: "We should protect the environment." }
    ],
    src: "Global Carbon Project / Carbon Brief"
  }
];
