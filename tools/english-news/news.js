// 時事英文主播台的新聞稿。每次「更新新聞」就整批換掉 STORIES。
// big / small：旁白時全螢幕新聞畫面上的大字和說明（每則第一句是主播鏡頭，不用寫）
// local: true 是台灣新聞（排在前面，標籤顯示 TAIWAN · 類別，側欄分「台灣／國際」兩組）
// 規則：用自己的話改寫（不照抄報導）、高中程度、每則 5–6 句；sents 每句會錄成 audio/<id>-<n>.m4a
// 改了句子要刪掉對應音檔，再在 Mac 跑 python3 scripts/make-audio.py
const EDITION = { date: "2026-12-20", label: "Dec 20, 2026" };

const INTRO = { en: "Good day, and welcome to TSSH English News. Here are today's top stories from Taiwan and around the world.", zh: "大家好，歡迎收看泰山英文新聞。以下是今天的台灣與國際重點新聞。" };
const OUTRO = { en: "That's all for today. Keep learning, and see you next time.", zh: "今天的新聞就到這裡。持續學習，我們下次見。" };

const STORIES = [
  {
    id: "marathon", tag: "SPORTS", icon: "🏃", local: true,
    title: "A Record Run in the Rain at the Taipei Marathon",
    zh: "台北馬拉松雨中跑出新紀錄",
    date: "Dec 20, 2026",
    sents: [
      { en: "About twenty-eight thousand runners joined the Taipei Marathon on Sunday, even though it was cold and rainy.", zh: "約兩萬八千名跑者週日參加台北馬拉松，儘管天氣又冷又下雨。" },
      { en: "More than five thousand foreign runners took part, the most ever.", zh: "超過五千名外國跑者參賽，人數創歷年新高。", big: "5,309 🌏", small: "foreign runners · the most ever" },
      { en: "The women's winner, Tigist Gashaw of Bahrain, finished in two hours, twenty-two minutes and forty-three seconds.", zh: "女子組冠軍是巴林的蒂吉斯特．加肖，成績是兩小時二十二分四十三秒。", big: "2:22:43", small: "women's winner · Tigist Gashaw (Bahrain)" },
      { en: "Her time broke the old course record by about a minute and a half.", zh: "她的成績比原本的大會紀錄快了大約一分半鐘。", big: "NEW RECORD 🏅", small: "old record: 2:24:17" },
      { en: "She said the rain and the fourteen-degree weather made her body feel heavy.", zh: "她說雨和攝氏十四度的天氣讓她覺得身體很沉重。", big: "🌧️ 14°C", small: "the rain made her feel heavy" },
      { en: "In the men's race, Collins Kipkorir of Kenya won in his very first Taipei Marathon.", zh: "男子組由肯亞的柯林斯．基普科里爾奪冠，這是他第一次參加台北馬拉松。", big: "2:12:46", small: "men's winner · Collins Kipkorir (Kenya)" }
    ],
    words: [
      { w: "marathon", pos: "n.", zh: "馬拉松", ex: "My father ran his first marathon last year." },
      { w: "foreign", pos: "adj.", zh: "外國的", ex: "Many foreign tourists visit Taipei 101." },
      { w: "finish", pos: "v.", zh: "完成；跑完", ex: "She finished the race in under an hour." },
      { w: "record", pos: "n.", zh: "紀錄", ex: "He set a new school record in the 100 meters." }
    ],
    src: "CNA (Focus Taiwan)"
  },
  {
    id: "cold", tag: "WEATHER", icon: "🥶", local: true,
    title: "Winter's First Cold Air Mass Arrives",
    zh: "今冬第一波大陸冷氣團報到",
    date: "Dec 20, 2026",
    sents: [
      { en: "Taiwan's first continental cold air mass of the winter arrived on Sunday.", zh: "今年冬天第一波大陸冷氣團週日抵達台灣。" },
      { en: "The temperature in Taipei dropped to thirteen point seven degrees early in the morning.", zh: "台北清晨的氣溫降到十三點七度。", big: "13.7°C", small: "Taipei, early Sunday morning" },
      { en: "The weather agency calls it a cold air mass when Taipei's lowest temperature falls to fourteen degrees or below.", zh: "台北最低溫降到十四度以下時，氣象署就稱為大陸冷氣團。", big: "≤ 14°C", small: "the rule for a cold air mass" },
      { en: "Taoyuan got an orange alert, and New Taipei, Hsinchu, Miaoli and Kinmen got yellow alerts for low temperatures.", zh: "桃園發布橙色燈號，新北、新竹、苗栗和金門則是黃色燈號的低溫特報。", big: "🟠 ORANGE · 🟡 YELLOW", small: "low-temperature alerts" },
      { en: "Some places in northern Taiwan may drop to about eight degrees on Monday morning.", zh: "北台灣部分地區週一早上可能降到八度左右。", big: "≈ 8°C", small: "Monday morning, northern lowlands" },
      { en: "Experts say Monday will be sunnier, but mornings and evenings will stay chilly.", zh: "專家說週一會比較晴朗，但早晚仍然寒冷。", big: "☀️ BUT CHILLY", small: "sunnier Monday · cold mornings and nights" }
    ],
    words: [
      { w: "temperature", pos: "n.", zh: "溫度；氣溫", ex: "The temperature dropped below ten degrees last night." },
      { w: "drop", pos: "v.", zh: "下降", ex: "Prices drop after the holidays." },
      { w: "alert", pos: "n.", zh: "警報；特報", ex: "The city issued a heavy rain alert." },
      { w: "chilly", pos: "adj.", zh: "寒冷的；冷颼颼的", ex: "Bring a jacket. It's chilly outside." }
    ],
    src: "CNA (Focus Taiwan) / Central Weather Administration"
  },
  {
    id: "alishan", tag: "TRAVEL", icon: "🚂", local: true,
    title: "New Alishan Train Starts Running on New Year's Day",
    zh: "阿里山新觀光列車元旦上路",
    date: "Dec 16, 2026",
    sents: [
      { en: "A new premium train called the EVI will start running on the Alishan Forest Railway on January first.", zh: "一列名叫 EVI 的新觀光列車，一月一日起將在阿里山林業鐵路上行駛。" },
      { en: "EVI means forest in the language of the Tsou, an Indigenous people of Alishan.", zh: "EVI 在阿里山原住民族鄒族的語言裡是「森林」的意思。", big: "EVI = 🌲 FOREST", small: "a word from the Tsou language" },
      { en: "It is the railway's first train with automatic doors, which makes the ride safer.", zh: "這是阿里山鐵路第一列有自動門的火車，讓乘車更安全。", big: "AUTOMATIC DOORS", small: "a first for the Alishan railway" },
      { en: "The train has seats for ninety-seven passengers, and everyone must book a seat.", zh: "列車有九十七個座位，所有乘客都必須訂位。", big: "97 SEATS", small: "reservations only · no standing tickets" },
      { en: "It will make one round trip a day between Chiayi and Alishan, and the trip up the mountain takes about five hours.", zh: "它每天在嘉義和阿里山之間來回一趟，上山大約要五個小時。", big: "≈ 5 HOURS", small: "Chiayi → Alishan, once a day" },
      { en: "A one-way ticket costs fifteen hundred dollars, but it is twenty percent cheaper on weekdays.", zh: "單程票價一千五百元，平日打八折。", big: "NT$1,500", small: "20% off on weekdays (NT$1,200)" }
    ],
    words: [
      { w: "Indigenous", pos: "adj.", zh: "原住民的", ex: "Taiwan has sixteen official Indigenous peoples." },
      { w: "automatic", pos: "adj.", zh: "自動的", ex: "The store has automatic doors." },
      { w: "passenger", pos: "n.", zh: "乘客", ex: "The bus can carry forty passengers." },
      { w: "round trip", pos: "n.", zh: "來回行程", ex: "A round trip ticket is cheaper than two one-way tickets." }
    ],
    src: "CNA (Focus Taiwan) / Alishan Forest Railway"
  },
  {
    id: "tardigrade", tag: "SPACE", icon: "🐻",
    title: "Tiny \"Water Bears\" Could Survive on Mars for 1,000 Years",
    zh: "小小「水熊蟲」可能在火星存活千年",
    date: "Dec 18, 2026",
    sents: [
      { en: "Scientists say tiny animals called tardigrades might be able to survive on Mars for more than a thousand years.", zh: "科學家說，一種叫水熊蟲的微小動物，也許能在火星上存活超過一千年。" },
      { en: "Tardigrades are also called water bears, and you need a microscope to see them.", zh: "水熊蟲又叫水熊，要用顯微鏡才看得到。", big: "🔬 WATER BEARS", small: "tiny animals under a microscope" },
      { en: "In a lab, researchers tested them with soil, radiation and air like those on Mars.", zh: "研究人員在實驗室裡，用類似火星的土壤、輻射和空氣測試牠們。", big: "🔴 MARS IN A LAB", small: "soil · radiation · air" },
      { en: "The animals stayed alive by drying out, curling up and slowing their bodies almost to a stop.", zh: "這些動物靠著脫水、縮成一團、讓身體幾乎停止運作來活下來。", big: "DRY · CURL UP · SLOW DOWN", small: "a sleep-like survival state" },
      { en: "However, they would still need protection from the sun's ultraviolet light.", zh: "不過，牠們仍然需要保護，避開太陽的紫外線。", big: "☀️ UV = DANGER", small: "they need protection from sunlight" },
      { en: "Scientists hope the study will help them learn how to keep humans safe on Mars one day.", zh: "科學家希望這項研究能幫助他們了解，將來如何讓人類在火星上保持安全。", big: "👩‍🚀 HUMANS ON MARS?", small: "lessons for future astronauts" }
    ],
    words: [
      { w: "survive", pos: "v.", zh: "存活；活下來", ex: "Plants cannot survive without water." },
      { w: "microscope", pos: "n.", zh: "顯微鏡", ex: "We looked at the cells under a microscope." },
      { w: "radiation", pos: "n.", zh: "輻射", ex: "Too much radiation is dangerous to the body." },
      { w: "protection", pos: "n.", zh: "保護", ex: "Sunscreen gives your skin protection from the sun." }
    ],
    src: "Penn State / ScienceDaily"
  },
  {
    id: "frog", tag: "NATURE", icon: "🐸",
    title: "An Australian Frog Hides a Color-Changing Secret",
    zh: "澳洲青蛙藏著會變色的秘密",
    date: "Dec 17, 2026",
    sents: [
      { en: "Scientists in Australia have found a hidden color trick on a well-known frog.", zh: "澳洲科學家在一種常見的青蛙身上，發現一個隱藏的顏色魔術。" },
      { en: "The green and golden bell frog has bright blue patches on the inside of its back legs.", zh: "綠金鈴蛙的後腿內側有亮藍色的斑塊。", big: "💙 BLUE PATCHES", small: "on the inside of its back legs" },
      { en: "Depending on the angle, the same patch can look blue or green.", zh: "從不同角度看，同一塊斑可能是藍色或綠色。", big: "BLUE ↔ GREEN", small: "it changes with the viewing angle" },
      { en: "This effect is called iridescence, and it is very rare in frogs.", zh: "這種效果叫做虹彩，在青蛙身上非常罕見。", big: "IRIDESCENCE ✨", small: "common in birds and butterflies, rare in frogs" },
      { en: "The colors are usually hidden, but they flash when the frog jumps.", zh: "這些顏色平常藏起來，青蛙跳起來時才會一閃而過。", big: "⚡ FLASH!", small: "seen only when the frog jumps" },
      { en: "Scientists think the sudden flash may surprise animals that want to eat the frog.", zh: "科學家認為，這突然的閃光可能會嚇到想吃青蛙的動物。", big: "😲 SURPRISE!", small: "it may scare off hungry animals" }
    ],
    words: [
      { w: "hidden", pos: "adj.", zh: "隱藏的", ex: "There is a hidden message in the picture." },
      { w: "angle", pos: "n.", zh: "角度", ex: "Take the photo from a different angle." },
      { w: "rare", pos: "adj.", zh: "罕見的；稀有的", ex: "Snow is rare in Taipei." },
      { w: "surprise", pos: "v.", zh: "使驚訝", ex: "The news surprised everyone in the class." }
    ],
    src: "University of Newcastle / ScienceDaily"
  },
  {
    id: "aiwrite", tag: "TECHNOLOGY", icon: "🤖",
    title: "Humans and AI Write Better Stories Together",
    zh: "人類和 AI 合作寫故事效果最好",
    date: "Dec 11, 2026",
    sents: [
      { en: "A new study says people and AI may write the best stories when they work together.", zh: "一項新研究指出，人類和 AI 合作時，可能寫出最好的故事。" },
      { en: "Researchers at Cornell University made groups of only humans, only AI, and both.", zh: "康乃爾大學的研究人員把參與者分成只有人類、只有 AI，以及兩者都有的組別。", big: "👥 · 🤖 · 👥+🤖", small: "three kinds of groups" },
      { en: "Each group chose and changed short stories again and again for twenty-five rounds.", zh: "每組反覆挑選和修改短篇故事，一共進行二十五回合。", big: "25 ROUNDS", small: "choose and revise stories" },
      { en: "The AI made more creative changes, but humans were better at keeping the stories connected.", zh: "AI 做出比較有創意的修改，但人類比較擅長讓故事前後連貫。", big: "🤖 vs 👥", small: "AI: more creative · humans: better connected" },
      { en: "The mixed groups did best, with new ideas and many different kinds of ideas.", zh: "混合組表現最好，既有新點子，點子的種類也很多元。", big: "👥+🤖 = BEST", small: "creative and diverse" },
      { en: "The researchers warn that if everyone uses the same AI, our ideas may start to look the same.", zh: "研究人員提醒，如果大家都用同一個 AI，我們的想法可能會越來越像。", big: "⚠️ SAME AI, SAME IDEAS?", small: "keep thinking in your own way" }
    ],
    words: [
      { w: "researcher", pos: "n.", zh: "研究人員", ex: "The researchers studied sleep in teenagers." },
      { w: "round", pos: "n.", zh: "回合；一輪", ex: "Our team won the first round of the quiz." },
      { w: "creative", pos: "adj.", zh: "有創意的", ex: "She always has creative ideas for art class." },
      { w: "connect", pos: "v.", zh: "連接；使連貫", ex: "Use \"however\" to connect these two ideas." }
    ],
    src: "Cornell University / ScienceDaily"
  }
];
