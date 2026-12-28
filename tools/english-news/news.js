// 時事英文主播台的新聞稿。每次「更新新聞」就整批換掉 STORIES。
// big / small：旁白時全螢幕新聞畫面上的大字和說明（每則第一句是主播鏡頭，不用寫）
// local: true 是台灣新聞（排在前面，標籤顯示 TAIWAN · 類別，側欄分「台灣／國際」兩組）
// 規則：用自己的話改寫（不照抄報導）、高中程度、每則 5–6 句；sents 每句會錄成 audio/<id>-<n>.m4a
// 改了句子要刪掉對應音檔，再在 Mac 跑 python3 scripts/make-audio.py
const EDITION = { date: "2026-12-28", label: "Dec 28, 2026" };

const INTRO = { en: "Good day, and welcome to TSSH English News. Here are today's top stories from Taiwan and around the world.", zh: "大家好，歡迎收看泰山英文新聞。以下是今天的台灣與國際重點新聞。" };
const OUTRO = { en: "That's all for today. Keep learning, and see you next time.", zh: "今天的新聞就到這裡。持續學習，我們下次見。" };

const STORIES = [
  {
    id: "manga", tag: "CULTURE", icon: "📚", local: true,
    title: "Taiwanese Comics Win Big at a Japanese Manga Award",
    zh: "台灣漫畫在日本國際漫畫賞大放異彩",
    date: "Dec 25, 2026",
    sents: [
      { en: "Four comics with ties to Taiwan have won prizes at the Japan International Manga Award.", zh: "四部和台灣有關的漫畫在日本國際漫畫賞得獎。" },
      { en: "This year, the contest received a record eight hundred and thirty-eight entries from one hundred and seventeen countries and regions.", zh: "今年這個比賽收到創紀錄的八百三十八件作品，來自一百一十七個國家和地區。", big: "838 ENTRIES", small: "a record · from 117 countries and regions" },
      { en: "Taiwanese artist D2 won a silver award for a story set in the countryside of southern Taiwan.", zh: "台灣漫畫家 D2 以一部發生在南台灣鄉下的故事得到銀賞。", big: "🥈 SILVER", small: "D2 · Moment of Reunion (逢之刻)" },
      { en: "Her comic shows local traditions such as the Mazu pilgrimage, and even shaved ice.", zh: "她的漫畫呈現媽祖遶境等在地傳統，甚至還有剉冰。", big: "🙏 🍧", small: "Mazu pilgrimage · shaved ice" },
      { en: "Two other Taiwanese works won bronze awards, and a Brazilian artist who has lived in Taiwan won one too.", zh: "另外兩部台灣作品得到銅賞，一位曾住在台灣的巴西漫畫家也得到一座。", big: "🥉 🥉 🥉", small: "The Unseen Train · The Spirit Isle of Formosa · adeus adeus" },
      { en: "The winners will receive their awards at a ceremony in Tokyo next March.", zh: "得獎者明年三月會在東京的頒獎典禮上領獎。", big: "TOKYO 🗼", small: "award ceremony · March 2027" }
    ],
    words: [
      { w: "award", pos: "n.", zh: "獎", ex: "She won an award for her science project." },
      { w: "contest", pos: "n.", zh: "比賽", ex: "Our class joined an English singing contest." },
      { w: "countryside", pos: "n.", zh: "鄉下；農村", ex: "My grandparents live in the countryside." },
      { w: "ceremony", pos: "n.", zh: "典禮", ex: "The graduation ceremony starts at nine." }
    ],
    src: "CNA (Focus Taiwan)"
  },
  {
    id: "cold", tag: "WEATHER", icon: "🥶", local: true,
    title: "Cold Air Brings Rime Ice to Taiwan's Mountains",
    zh: "冷氣團來襲，台灣山區出現霧淞",
    date: "Dec 27, 2026",
    sents: [
      { en: "A strong cold air mass from the continent made much of Taiwan very cold on Sunday.", zh: "一波強烈大陸冷氣團讓台灣大部分地區在星期天非常寒冷。" },
      { en: "The Central Weather Administration warned that the temperature could fall to ten degrees or lower in many places.", zh: "中央氣象署警告，許多地方的氣溫可能降到十度以下。", big: "≤ 10°C", small: "Central Weather Administration · Dec 27" },
      { en: "On Sunday morning, the lowest temperature in low-lying areas was seven point eight degrees, in New Taipei and Chiayi.", zh: "星期天早上，平地最低溫是七點八度，出現在新北和嘉義。", big: "7.8°C", small: "Shimen, New Taipei · East District, Chiayi City" },
      { en: "High in the mountains of Yilan, it reached zero degrees, and trees at Taipingshan were covered in rime ice.", zh: "在宜蘭的高山上，氣溫降到零度，太平山的樹木覆蓋了霧淞。", big: "❄️ 0°C", small: "rime ice at Taipingshan, Yilan" },
      { en: "Rime ice forms when tiny drops of water in fog freeze onto cold trees and plants.", zh: "霧裡的小水滴在寒冷的樹木和植物上結冰，就形成霧淞。", big: "WHAT IS RIME ICE?", small: "fog drops freeze on trees" },
      { en: "The cold air will weaken on Monday, but another cold air mass is expected around New Year's Day.", zh: "冷空氣星期一會減弱，但預計元旦前後還有另一波冷氣團。", big: "🧣 NEW YEAR", small: "next cold air mass ≈ Jan 1" }
    ],
    words: [
      { w: "temperature", pos: "n.", zh: "溫度；氣溫", ex: "The temperature dropped quickly at night." },
      { w: "freeze", pos: "v.", zh: "結冰；凍結", ex: "Water starts to freeze at zero degrees." },
      { w: "weaken", pos: "v.", zh: "減弱；變弱", ex: "The storm will weaken by tomorrow." },
      { w: "mass", pos: "n.", zh: "團；大量", ex: "A huge mass of clouds covered the sky." }
    ],
    src: "CNA (Focus Taiwan) / Central Weather Administration"
  },
  {
    id: "hawks", tag: "SPORTS", icon: "⚾", local: true,
    title: "TSG Hawks Sign a Japanese Pitcher",
    zh: "台鋼雄鷹簽下日本投手",
    date: "Dec 27, 2026",
    sents: [
      { en: "The TSG Hawks, a baseball team based in Kaohsiung, have signed a Japanese pitcher for next season.", zh: "以高雄為主場的棒球隊台鋼雄鷹，簽下一位日本投手打下個球季。" },
      { en: "Shota Abe is thirty-four years old and will wear the number eighty-seven.", zh: "阿部翔太三十四歲，會穿八十七號球衣。", big: "#87", small: "Shota Abe · age 34" },
      { en: "He played for six seasons with the Orix Buffaloes in Japan's top professional league.", zh: "他在日本職棒最高層級的歐力士猛牛隊打了六個球季。", big: "6 SEASONS", small: "Orix Buffaloes · NPB 2021–2026" },
      { en: "He usually pitched in relief, coming into games late to protect a lead.", zh: "他通常擔任後援投手，在比賽後段上場守住領先。", big: "143 GAMES", small: "relief pitcher · 2.68 ERA" },
      { en: "In his first practice game for the Hawks, he struck out seven batters in three perfect innings.", zh: "他替雄鷹出賽的第一場熱身賽，投了三局完美、三振七名打者。", big: "⚾ 7 K", small: "3 perfect innings" },
      { en: "The team hopes he can help the Hawks win their first championship.", zh: "球隊希望他能幫雄鷹拿下隊史第一座冠軍。", big: "🏆 FIRST TITLE?", small: "2027 CPBL season" }
    ],
    words: [
      { w: "pitcher", pos: "n.", zh: "投手", ex: "The pitcher threw the ball very fast." },
      { w: "season", pos: "n.", zh: "球季；季節", ex: "The new season starts in March." },
      { w: "professional", pos: "adj.", zh: "職業的；專業的", ex: "He wants to be a professional singer." },
      { w: "championship", pos: "n.", zh: "冠軍；錦標賽", ex: "Our school won the basketball championship." }
    ],
    src: "CNA (Focus Taiwan)"
  },
  {
    id: "bees", tag: "NATURE", icon: "🐝",
    title: "A New Food Helps Honeybees Stay Healthy",
    zh: "新食物幫蜜蜂保持健康",
    date: "Dec 21, 2026",
    sents: [
      { en: "Scientists have found a new way to feed honeybees, and it could help keep more colonies alive.", zh: "科學家找到餵蜜蜂的新方法，可能幫助更多蜂群存活。" },
      { en: "Bees need special fats called sterols, but they cannot make them and must get them from pollen.", zh: "蜜蜂需要一種叫固醇的特殊脂質，但牠們無法自己製造，必須從花粉取得。", big: "🌼 POLLEN", small: "bees need sterols from pollen" },
      { en: "Researchers at the University of Oxford changed yeast so that it could make six of these important sterols.", zh: "牛津大學的研究人員改造酵母，讓它能製造其中六種重要的固醇。", big: "🧪 YEAST", small: "University of Oxford · 6 key sterols" },
      { en: "In greenhouse tests, bee colonies that ate the new food raised up to fifteen times more young bees.", zh: "在溫室試驗中，吃新食物的蜂群養大的幼蜂最多多出十五倍。", big: "× 15", small: "young bees raised · 3-month greenhouse test" },
      { en: "In a farm trial in the United States, eighty-five percent of colonies on the new food were still alive in March, compared with about seventy-one percent on normal food.", zh: "在美國的農場試驗中，吃新食物的蜂群有百分之八十五活到三月，吃一般食物的大約百分之七十一。", big: "85% vs 71%", small: "colonies alive in March · California & Idaho" },
      { en: "Bees pollinate many of our fruits and vegetables, so healthier bees are good news for everyone.", zh: "蜜蜂替許多蔬果授粉，所以蜜蜂更健康對大家都是好消息。", big: "🍎 🥕 🐝", small: "bees help grow our food" }
    ],
    words: [
      { w: "pollen", pos: "n.", zh: "花粉", ex: "Some people sneeze because of pollen in spring." },
      { w: "yeast", pos: "n.", zh: "酵母", ex: "We need yeast to make bread." },
      { w: "trial", pos: "n.", zh: "試驗；試用", ex: "The new medicine is still in a trial." },
      { w: "pollinate", pos: "v.", zh: "授粉", ex: "Butterflies also help pollinate flowers." }
    ],
    src: "University of Oxford / ScienceDaily"
  },
  {
    id: "baboons", tag: "ANIMALS", icon: "🐒",
    title: "Some Baboons Like a Challenge",
    zh: "有些狒狒喜歡挑戰",
    date: "Dec 24, 2026",
    sents: [
      { en: "A new study suggests that some baboons enjoy a challenge, just like many people do.", zh: "一項新研究指出，有些狒狒和許多人一樣喜歡挑戰。" },
      { en: "Scientists in France studied twenty-two guinea baboons that could play games on touch screens.", zh: "法國的科學家研究了二十二隻會玩觸控螢幕遊戲的幾內亞狒狒。", big: "22 BABOONS", small: "CNRS primate station · France" },
      { en: "The baboons could choose easy or hard tasks, and they got food for right answers.", zh: "狒狒可以選簡單或困難的題目，答對就有食物。", big: "EASY or HARD?", small: "food reward for right answers" },
      { en: "Most of them picked the easiest task about two-thirds of the time.", zh: "大部分狒狒大約三分之二的時間選最簡單的題目。", big: "≈ 2/3", small: "chose the easiest task" },
      { en: "But two baboons, Mako and Lome, kept choosing harder tasks, even though easy food was available.", zh: "但有兩隻狒狒 Mako 和 Lome，明明有簡單的食物可拿，還是一直選比較難的題目。", big: "MAKO & LOME 💪", small: "chose harder tasks again and again" },
      { en: "The researchers now want to find out whether the baboons can feel that they are making progress.", zh: "研究人員接下來想了解狒狒是否能感覺到自己在進步。", big: "NEXT: PROGRESS?", small: "PLOS One · Dec 2026" }
    ],
    words: [
      { w: "challenge", pos: "n.", zh: "挑戰", ex: "Learning a new language is a fun challenge." },
      { w: "task", pos: "n.", zh: "任務；工作", ex: "Finish this task before lunch." },
      { w: "available", pos: "adj.", zh: "可取得的；有空的", ex: "Free water is available in the hall." },
      { w: "progress", pos: "n.", zh: "進步；進展", ex: "You have made great progress in English." }
    ],
    src: "PLOS One / ScienceDaily"
  },
  {
    id: "galaxy", tag: "SPACE", icon: "🌌",
    title: "Hubble Finds a Galaxy With a Sideways Center",
    zh: "哈伯望遠鏡發現中心側著轉的星系",
    date: "Dec 25, 2026",
    sents: [
      { en: "NASA's Hubble Space Telescope has taken a picture of a very unusual galaxy.", zh: "美國太空總署的哈伯太空望遠鏡拍到一個非常特別的星系。" },
      { en: "The galaxy, called NGC 4698, is about fifty-five million light-years away from Earth.", zh: "這個星系叫 NGC 4698，離地球大約五千五百萬光年。", big: "55 MILLION", small: "light-years · NGC 4698 in Virgo" },
      { en: "In most spiral galaxies, the center and the flat disk spin in the same direction.", zh: "在大多數螺旋星系中，中心和扁平的盤面朝同一個方向旋轉。", big: "🌀", small: "center and disk spin together" },
      { en: "But in this galaxy, the center is tilted and spins at a right angle to the disk.", zh: "但這個星系的中心是傾斜的，旋轉方向和盤面成直角。", big: "↻ 90°", small: "the center spins sideways" },
      { en: "Astronomers know of only a few spiral galaxies like this, so it is very rare.", zh: "天文學家只知道少數幾個像這樣的螺旋星系，所以非常罕見。", big: "VERY RARE", small: "only a handful known" },
      { en: "Scientists think it may have joined together with a smaller galaxy long ago.", zh: "科學家認為它可能很久以前和一個較小的星系合併過。", big: "💥 MERGER?", small: "a hydrogen 'tail' is a clue" }
    ],
    words: [
      { w: "unusual", pos: "adj.", zh: "不尋常的；特別的", ex: "It is unusual to see snow in Taipei." },
      { w: "direction", pos: "n.", zh: "方向", ex: "Which direction is the train station?" },
      { w: "angle", pos: "n.", zh: "角度", ex: "Take the photo from a different angle." },
      { w: "rare", pos: "adj.", zh: "罕見的；稀有的", ex: "This bird is very rare in Taiwan." }
    ],
    src: "NASA / ScienceDaily"
  }
];
