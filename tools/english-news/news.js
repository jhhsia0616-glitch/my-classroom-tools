// 時事英文主播台的新聞稿。每次「更新新聞」就整批換掉 STORIES。
// 規則：用自己的話改寫（不照抄報導）、高中程度、每則 5–6 句；sents 每句會錄成 audio/<id>-<n>.m4a
// 改了句子要刪掉對應音檔，再在 Mac 跑 python3 scripts/make-audio.py
const EDITION = { date: "2026-12-15", label: "Dec 15, 2026" };

const INTRO = { en: "Good day, and welcome to TSSH English News. Here are today's top stories.", zh: "大家好，歡迎收看泰山英文新聞。以下是今天的重點新聞。" };
const OUTRO = { en: "That's all for today. Keep learning, and see you next time.", zh: "今天的新聞就到這裡。持續學習，我們下次見。" };

const STORIES = [
  {
    id: "roman", tag: "SPACE", icon: "🔭",
    title: "New Space Telescope Sends Back First Pictures",
    zh: "新太空望遠鏡傳回首批影像",
    date: "Dec 7, 2026",
    sents: [
      { en: "NASA has released the first pictures from its new Nancy Grace Roman Space Telescope.", zh: "美國太空總署公布了新的南西．葛蕾絲．羅曼太空望遠鏡的首批影像。" },
      { en: "The telescope went into space about three months ago.", zh: "這座望遠鏡大約三個月前升空。" },
      { en: "Its camera can see an area of sky about one hundred times wider than the Hubble telescope can.", zh: "它的相機能看到的天空範圍，大約是哈伯望遠鏡的一百倍寬。" },
      { en: "The seven images show bright clouds of gas, the center of our galaxy, and groups of faraway galaxies.", zh: "這七張影像拍到明亮的氣體雲、銀河系中心，以及遙遠的星系團。" },
      { en: "The largest picture is made of more than ten billion pixels.", zh: "最大的一張影像超過一百億畫素。" },
      { en: "Scientists say the photos prove the telescope is working well, and its main science work will begin next month.", zh: "科學家表示，這些照片證明望遠鏡運作良好，主要的科學任務下個月就會開始。" }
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
      { en: "During El Niño, the ocean near the equator becomes warmer than usual.", zh: "聖嬰現象發生時，赤道附近的海水會比平常溫暖。" },
      { en: "NASA researchers say this year's event grew very quickly.", zh: "美國太空總署的研究人員說，今年這次增強得非常快。" },
      { en: "Satellite data shows it looks a lot like the famous El Niño of 1997 and 1998.", zh: "衛星資料顯示，它和 1997 到 1998 年那次著名的聖嬰現象非常相似。" },
      { en: "That event brought heavy rain to some places and dry weather to others.", zh: "那一次讓某些地方下大雨，其他地方則變得乾旱。" },
      { en: "Experts say it could affect weather around the world well into next year.", zh: "專家表示，它可能影響全球天氣直到明年。" }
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
      { en: "The drop is small, only about zero point four percent.", zh: "降幅很小，只有大約百分之零點四。" },
      { en: "The main reason is that people around the world used less oil.", zh: "主要原因是全球的石油用量減少了。" },
      { en: "However, fires and the cutting of forests released more carbon than before.", zh: "然而，森林火災和砍伐森林釋放出比以前更多的碳。" },
      { en: "Because of this, total emissions are expected to reach a new record.", zh: "因此，總排放量預計將創下新紀錄。" },
      { en: "Scientists say protecting forests is just as important as using less fuel.", zh: "科學家說，保護森林和少用燃料一樣重要。" }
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
