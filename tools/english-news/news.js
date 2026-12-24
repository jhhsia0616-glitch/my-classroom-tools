// 時事英文主播台的新聞稿。每次「更新新聞」就整批換掉 STORIES。
// big / small：旁白時全螢幕新聞畫面上的大字和說明（每則第一句是主播鏡頭，不用寫）
// local: true 是台灣新聞（排在前面，標籤顯示 TAIWAN · 類別，側欄分「台灣／國際」兩組）
// 規則：用自己的話改寫（不照抄報導）、高中程度、每則 5–6 句；sents 每句會錄成 audio/<id>-<n>.m4a
// 改了句子要刪掉對應音檔，再在 Mac 跑 python3 scripts/make-audio.py
const EDITION = { date: "2026-12-24", label: "Dec 24, 2026" };

const INTRO = { en: "Good day, and welcome to TSSH English News. Here are today's top stories from Taiwan and around the world.", zh: "大家好，歡迎收看泰山英文新聞。以下是今天的台灣與國際重點新聞。" };
const OUTRO = { en: "That's all for today. Keep learning, and see you next time.", zh: "今天的新聞就到這裡。持續學習，我們下次見。" };

const STORIES = [
  {
    id: "orangutan", tag: "ANIMALS", icon: "🦧", local: true,
    title: "Baby Doctors Help Save a Tiny Orangutan at Taipei Zoo",
    zh: "新生兒科醫師幫忙救回台北動物園的紅毛猩猩寶寶",
    date: "Dec 21, 2026",
    sents: [
      { en: "A baby orangutan at Taipei Zoo is now healthy and playful after a very hard start in life.", zh: "台北動物園一隻紅毛猩猩寶寶經歷艱辛的開始後，現在健康又活潑。" },
      { en: "The baby, named Yi Bao, was born in June, about five weeks earlier than usual.", zh: "這隻名叫乙寶的寶寶在六月出生，比正常早了大約五週。", big: "5 WEEKS EARLY", small: "born June 29 · about 30 weeks" },
      { en: "Like many premature babies, she had serious trouble breathing and needed a machine to help her.", zh: "和許多早產兒一樣，她呼吸非常困難，需要機器幫忙。", big: "🫁 BREATHING HELP", small: "a machine helped her breathe" },
      { en: "The zoo's vets worked with a doctor who usually cares for newborn human babies.", zh: "動物園的獸醫和一位平常照顧人類新生兒的醫師合作。", big: "🩺 + 🐾", small: "NTU Children's Hospital × Taipei Zoo vets" },
      { en: "They even practiced the birth together a week before the operation.", zh: "他們甚至在手術前一週一起演練接生。", big: "PRACTICE FIRST", small: "a week before the operation" },
      { en: "Bornean orangutans are critically endangered, so every healthy baby is very important.", zh: "婆羅洲紅毛猩猩極度瀕危，所以每一個健康的寶寶都非常重要。", big: "CRITICALLY ENDANGERED", small: "Bornean orangutan · IUCN Red List" }
    ],
    words: [
      { w: "premature", pos: "adj.", zh: "早產的；過早的", ex: "Premature babies often need extra care." },
      { w: "newborn", pos: "adj.", zh: "新生的", ex: "The nurse held the newborn baby gently." },
      { w: "operation", pos: "n.", zh: "手術", ex: "My grandfather is resting after his operation." },
      { w: "endangered", pos: "adj.", zh: "瀕臨絕種的", ex: "Pandas were once an endangered animal." }
    ],
    src: "CNA (Focus Taiwan) / Taipei Zoo"
  },
  {
    id: "orchid", tag: "SCIENCE", icon: "🌸", local: true,
    title: "Taiwan Grows a Tiny New Moth Orchid",
    zh: "台灣培育出迷你新品種蝴蝶蘭",
    date: "Dec 23, 2026",
    sents: [
      { en: "Taiwan has created a new moth orchid with flowers only about three centimeters wide.", zh: "台灣培育出一種新的蝴蝶蘭，花朵只有大約三公分寬。" },
      { en: "The new variety was developed by researchers at the Ministry of Agriculture.", zh: "這個新品種是由農業部的研究人員培育出來的。", big: "🌸 3 cm", small: "new variety · 'Perona'" },
      { en: "Its small flowers grow close together, so a stem looks like a bunch of grapes.", zh: "它的小花長得很密，所以一枝花看起來像一串葡萄。", big: "🍇", small: "flowers grow in bunches" },
      { en: "The flowers have reddish-purple stripes and a bright yellow lip.", zh: "花朵有紅紫色的條紋和亮黃色的唇瓣。", big: "PURPLE + YELLOW", small: "reddish-purple stripes · yellow lip" },
      { en: "The whole plant is only about twenty centimeters tall, so it fits easily on a desk.", zh: "整株植物只有大約二十公分高，很容易放在書桌上。", big: "≈ 20 cm", small: "perfect for a desk or table" },
      { en: "It also needs less time to grow, which can help flower farmers.", zh: "它的生長時間也比較短，可以幫助花農。", big: "FASTER 🌱", small: "a shorter time to grow" }
    ],
    words: [
      { w: "orchid", pos: "n.", zh: "蘭花", ex: "Taiwan is famous for its beautiful orchids." },
      { w: "variety", pos: "n.", zh: "品種；種類", ex: "This apple variety is very sweet." },
      { w: "bunch", pos: "n.", zh: "一串；一束", ex: "She bought a bunch of bananas." },
      { w: "desk", pos: "n.", zh: "書桌", ex: "Keep your desk clean and tidy." }
    ],
    src: "CNA (Focus Taiwan) / Ministry of Agriculture"
  },
  {
    id: "pixar", tag: "CULTURE", icon: "🎈", local: true,
    title: "Step Inside Pixar Movies in Kaohsiung",
    zh: "到高雄走進皮克斯電影場景",
    date: "Dec 16, 2026",
    sents: [
      { en: "A big Pixar exhibition has opened in Kaohsiung, just in time for the winter holidays.", zh: "一場大型皮克斯展覽在高雄開幕，正好趕上寒假。" },
      { en: "Visitors can walk through thirteen life-size sets based on ten Disney and Pixar films.", zh: "參觀者可以走進十三個以十部迪士尼和皮克斯電影打造的實景大小場景。", big: "13 SETS 🎬", small: "from 10 Disney and Pixar films" },
      { en: "They include scenes from Toy Story, Finding Nemo, Coco and Up.", zh: "其中包括《玩具總動員》、《海底總動員》、《可可夜總會》和《天外奇蹟》的場景。", big: "🧸 🐠 🎸 🎈", small: "Toy Story · Finding Nemo · Coco · Up" },
      { en: "Sounds, lights and even smells make visitors feel like they are inside the movies.", zh: "聲音、燈光甚至氣味，讓參觀者覺得自己就在電影裡。", big: "SOUND · LIGHT · SMELL", small: "an immersive experience" },
      { en: "The shop also sells a Pixar version of Taiwan's classic striped market bag.", zh: "商店也賣皮克斯版本的台灣經典條紋茄芷袋。", big: "🛍️ 茄芷袋", small: "only in Taiwan" },
      { en: "The exhibition runs until April eighteenth, and a single ticket costs eight hundred and fifty Taiwan dollars.", zh: "展覽到四月十八日，單人票是新台幣八百五十元。", big: "NT$850", small: "until April 18, 2027 · Light Rail C8" }
    ],
    words: [
      { w: "exhibition", pos: "n.", zh: "展覽", ex: "We saw a dinosaur exhibition at the museum." },
      { w: "include", pos: "v.", zh: "包括", ex: "The price does not include drinks." },
      { w: "version", pos: "n.", zh: "版本", ex: "I like the movie version more than the book." },
      { w: "ticket", pos: "n.", zh: "票", ex: "Do you have a ticket for the concert?" }
    ],
    src: "CNA (Focus Taiwan)"
  },
  {
    id: "elephant", tag: "ANIMALS", icon: "🐘",
    title: "A Lost Baby Elephant Finds Her Family",
    zh: "走失的小象找回家人",
    date: "Dec 23, 2026",
    sents: [
      { en: "In Kenya, scientists helped a lost baby elephant find her family again.", zh: "在肯亞，科學家幫助一隻走失的小象重新找到家人。" },
      { en: "The four-month-old calf had lost her mother and wandered into a tourist camp alone.", zh: "這隻四個月大的小象失去了媽媽，獨自走進一處觀光營地。", big: "4 MONTHS OLD 🐘", small: "a lost calf in northern Kenya" },
      { en: "Researchers searched a large reserve with about forty elephant families to find where she belonged.", zh: "研究人員在一個大約有四十個大象家族的保護區裡尋找她的家。", big: "≈ 40 FAMILIES", small: "Samburu National Reserve" },
      { en: "When they found the right group, her aunt recognized her right away.", zh: "找到對的象群時，她的阿姨馬上認出了她。", big: "AUNT ADELAIDE 💛", small: "she knew the calf at once" },
      { en: "The family welcomed her with loud rumbles and trumpets, and another aunt began to feed her milk.", zh: "家族用低沉的叫聲和象鳴歡迎她，另一位阿姨開始餵她喝奶。", big: "RUMBLE! 🎺", small: "a happy family welcome" },
      { en: "The story shows how elephant families take care of each other.", zh: "這個故事告訴我們，大象家族會互相照顧。", big: "FAMILY FIRST", small: "elephants care for each other" }
    ],
    words: [
      { w: "calf", pos: "n.", zh: "幼象；小牛", ex: "The calf stayed close to its mother." },
      { w: "wandered", pos: "v.", zh: "閒逛；走失（wander 的過去式）", ex: "The little dog wandered away from home." },
      { w: "recognized", pos: "v.", zh: "認出（recognize 的過去式）", ex: "I recognized my old teacher at the station." },
      { w: "welcomed", pos: "v.", zh: "歡迎（welcome 的過去式）", ex: "The class welcomed the new student." }
    ],
    src: "Colorado State University / ScienceDaily"
  },
  {
    id: "roman", tag: "SPACE", icon: "🔭",
    title: "NASA's New Telescope Makes a Star Almost Disappear",
    zh: "NASA 新望遠鏡讓一顆恆星幾乎消失",
    date: "Dec 15, 2026",
    sents: [
      { en: "NASA's new Roman Space Telescope has made a bright star almost disappear.", zh: "NASA 新的羅曼太空望遠鏡讓一顆明亮的恆星幾乎消失。" },
      { en: "A special tool on the telescope blocked more than ninety-nine point nine nine nine nine percent of the star's light.", zh: "望遠鏡上的特殊儀器擋住了超過百分之九十九點九九九九的星光。", big: "99.9999%", small: "of the starlight blocked" },
      { en: "Its tiny mirrors can change shape by less than the width of a single atom.", zh: "它的微小鏡面可以調整形狀，幅度比一個原子的寬度還小。", big: "< 1 ATOM", small: "mirror control · about 10 picometers" },
      { en: "Blocking a star's glare makes it possible to see faint planets moving around it.", zh: "擋住恆星的強光，就有可能看到繞著它運行的黯淡行星。", big: "🪐", small: "finding planets around other stars" },
      { en: "The telescope was launched in August, and it will begin its full science work by January first.", zh: "這座望遠鏡八月發射，將在一月一日前開始全面的科學任務。", big: "JAN 1, 2027", small: "launched Aug 30, 2026" }
    ],
    words: [
      { w: "telescope", pos: "n.", zh: "望遠鏡", ex: "We looked at the moon through a telescope." },
      { w: "disappear", pos: "v.", zh: "消失", ex: "The sun began to disappear behind the clouds." },
      { w: "faint", pos: "adj.", zh: "微弱的；黯淡的", ex: "I heard a faint sound outside the door." },
      { w: "launched", pos: "v.", zh: "發射（launch 的過去式）", ex: "The rocket was launched last night." }
    ],
    src: "NASA / ScienceDaily"
  },
  {
    id: "wood", tag: "SCIENCE", icon: "🪵",
    title: "Scientists Turn Wood into a Clear, Strong Material",
    zh: "科學家把木頭變成透明又堅固的材料",
    date: "Dec 23, 2026",
    sents: [
      { en: "Scientists in Sweden have turned ordinary wood into a clear, bendable material.", zh: "瑞典科學家把普通的木頭變成透明、可彎曲的材料。" },
      { en: "They started with balsa, a very light wood often used in model airplanes.", zh: "他們用輕木做實驗，這是一種常用來做模型飛機的超輕木材。", big: "BALSA 🪵", small: "a light wood used in model planes" },
      { en: "Chemical baths removed parts of the wood until only its cellulose skeleton was left.", zh: "化學溶液去除木頭的部分成分，最後只剩下纖維素骨架。", big: "CELLULOSE", small: "the wood's natural skeleton" },
      { en: "After drying in the air, it became a thin, transparent film.", zh: "在空氣中乾燥後，它變成一層薄薄的透明薄膜。", big: "🔍 TRANSPARENT", small: "a thin, clear film" },
      { en: "For its weight, the new material is about as strong as aluminum and much stronger than many plastics.", zh: "以重量來說，這種新材料和鋁差不多堅固，比很多塑膠堅固得多。", big: "≈ ALUMINUM 💪", small: "strength for its weight" },
      { en: "It is still only made in the lab, but one day it could replace some plastics.", zh: "它目前還只能在實驗室製造，但有一天可能取代部分塑膠。", big: "🌱 vs PLASTIC", small: "still a lab experiment · Linköping University" }
    ],
    words: [
      { w: "ordinary", pos: "adj.", zh: "普通的", ex: "It was just an ordinary day at school." },
      { w: "material", pos: "n.", zh: "材料", ex: "This bag is made of a strong material." },
      { w: "transparent", pos: "adj.", zh: "透明的", ex: "The box is transparent, so you can see inside." },
      { w: "replace", pos: "v.", zh: "取代；更換", ex: "We need to replace the old light bulb." }
    ],
    src: "Linköping University / ScienceDaily"
  }
];
