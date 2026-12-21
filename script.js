/* ==========================================================
   Iris's Bilingual Interactive Reflection Journal
   Handles: ZH/EN toggle, Blur-to-Focus lens, Wallet pockets,
            Lightbox modal, Checkable next steps, Scroll reveal
   ========================================================== */

const I18N = {
  zh: {
    "meta.title": "從模糊到對焦｜From Blurry to Clear — Iris 的設計思考反思手札",
    "meta.issue": "ISSUE 01 · 2026",
    "meta.authorLabel": "作者 / AUTHOR",
    "meta.courseLabel": "課程 / COURSE",
    "meta.courseVal": "設計思考 · 個人成長期末反思",
    "meta.periodLabel": "時間 / SPAN",
    "meta.periodVal": "Autumn 2026 · 3–4 個月",
    "meta.formatLabel": "閱讀方式 / FORMAT",
    "meta.formatVal": "雙語互動手札（可切換繁中 / EN）",

    "nav.design": "I. 設計",
    "nav.future": "II. 未來",
    "nav.convergence": "交會",
    "nav.next": "未完待續",

    "hero.drift1": "商業提案好空泛",
    "hero.drift2": "哪裡都能走",
    "hero.drift3": "設計到底在哪？",
    "hero.drift4": "怕走彎路",
    "hero.drift5": "永續設計會不會太空？",
    "hero.drift6": "只解小問題有用嗎？",

    "hero.eyebrow": "期末反思手札 · 3–4 個月的轉變",
    "hero.title": "從<em>模糊</em><br />到<em>對焦</em>",
    "hero.lead":
      "這三、四個月，我原本以為這堂課會幫我「找到一個完美的答案」。沒想到最後留下的，是兩件更安靜、卻更真實的收穫：重新懂了什麼叫「設計」，也終於不再那麼害怕未來暫時的模糊。",
    "hero.focusHint": "試著轉動焦距，看看這學期改變了什麼 ↘",
    "hero.blurLabel": "模糊",
    "hero.clearLabel": "對焦",
    "hero.track1": "重新看見「設計」",
    "hero.track2": "重新安放「未來」",
    "hero.artNote": "fig. 01 — 把原本飄在空中的焦慮，慢慢框進眼前的小事裡。",

    "prologue.kicker": "寫在前面 · Editor's Note",
    "prologue.text":
      "這份反思不想寫成一篇「我每週都完美執行計畫、最後大澈大悟」的故事。老實說，我沒把晚睡的個人專案做起來，也沒有每週照表查碩士。但正是那些卡住的瞬間、課堂裡的小活動、一部影片，還有下課後和老師及同學的幾句對話，讓我看見這學期的自己真的長出了一點不一樣的視角。",

    "t1.title": "重新看見「設計」",
    "t1.subtitle": "從「這只是空泛的提案發想吧？」到第一次真的理解：為什麼它叫做設計思考。",

    "t1.c1.tag": "以前的盲點",
    "t1.c1.title": "「只覺得像發想，完全感覺不到設計在哪裡。」",
    "t1.c1.p1":
      "其實這不是我第一次接觸「設計思考」。以前在一些課堂或活動裡，它常常被拿來做商業提案發想，或是解決某種龐大的社會創新問題。每次討論到最後，我都覺得流程很抽象、結論很空泛——好像我們只是圍在一起想出一個聽起來很偉大的點子，卻摸不著也碰不到。",
    "t1.c1.p2":
      "那時候我心裡一直有個盲點：既然最後產出只是一個口頭提案，為什麼它要叫做「設計」思考？我只感覺到「發想」，感覺不到「設計」。",

    "t1.c2.tag": "同理心活動 · 真實日常",
    "t1.c2.title": "原來我們畫的不是陌生人，而是晚睡的自己。",
    "t1.c2.p1":
      "第一次讓我覺得設計思考「不再那麼遙遠」，是課堂上練習同理心的那個活動。我們那一組試著描繪一個虛擬人物的一天，把組員身上都有的困擾放進她身上——像我們共同的問題就是「晚睡」、作息塞得太滿、還有伴隨而來的社交壓力。",
    "t1.c2.p2":
      "我們給她畫了黑眼圈、巧克力、薯條跟飲料，列了四個看起來很可愛又具體的目標：一週少於兩次宵夜、固定作息、專注自己的優先順序、還有更彈性地調整日常。",
    "t1.c2.honest":
      "說實話，這個後來本來應該延伸成我的個人發展計畫，但最後我實在有點做不到，就沒有繼續執行。不過整個同理與發想的過程，還是第一次讓我真的感覺到：喔，這套方法真的有碰到我的日常生活。",
    "t1.c2.photoCap": "課堂手繪海報｜「晚睡女大生」同理練習",
    "t1.c2.zoom": "↗ 點圖放大",
    "t1.c2.doodle": "* 黑眼圈畫得特別真實的那一位，其實就是我們每個人。",
    "t1.c2.modalCap": "課堂同理心活動手繪海報：我們組員一起描繪的「晚睡女大生」與 4 個生活目標（與組員 Max、Luise 共同創作）。",

    "t1.c3.tag": "設計錢包 · 關鍵轉折",
    "t1.c3.title": "「啊，難怪叫做『設計』思考。」",
    "t1.c3.p1":
      "另一個讓我印象很深的活動，是重新設計一個錢包——思考它到底要怎麼改，才能更貼合使用者的真實需求。老實說，它的思考步驟跟我以前做商業提案、社會創新時用到的非常像；但神奇的是，這次的對象是一個摸得到的「物品」。",
    "t1.c3.artNote": "fig. 02 — 當對象從「抽象議題」變成「手裡的錢包」。",
    "t1.c3.tab1": "夾層 01｜以前",
    "t1.c3.tab2": "夾層 02｜差異",
    "t1.c3.tab3": "夾層 03｜頓悟",
    "t1.c3.panel1": "以前想商業提案或社會創新時，題目總是太大、太抽象，讓人覺得「講得很漂亮但不知道怎麼落地」，好像只是在腦袋裡空轉發想。",
    "t1.c3.panel2": "這一次，雖然用了非常相似的流程，但我們面對的是一個真實、拿在手上的錢包。每一個改動都要回應一個具體的使用情境。",
    "t1.c3.panel3": "我突然補上了以前那塊盲點：除了發想之外，我「真的在設計一個東西給這個人」。難怪這套思維方式，叫做設計思考。",

    "t1.c4.tag": "課堂影片 · TEDx 啟發",
    "t1.c4.title": "當冰冷的核磁共振室，變成一艘海盜冒險船。",
    "t1.c4.p1":
      "老師在課堂上放過一部很讓人印象深刻的 TEDx 演講（Doug Dietz 談兒童醫療體驗的設計改造）。原本那個核磁共振（MRI）的機器對小朋友來說像個巨大的怪獸，冰冷、吵雜、讓人害怕得不敢進去。",
    "t1.c4.p2":
      "後來他沒有只從工程角度去改機器，而是站在孩子的視角重新設計整個環境——加入海盜冒險船（以及叢林／太空等不同主題場景），把原本令人恐懼的檢查變成一場遊戲。那一刻我真的被擊中了：原來設計思考不是只停在發想紙上，它可以很溫柔、很具體地解決一個真實的人正在經歷的恐懼。",
    "t1.c4.footnote":
      "小筆記｜我最記得海盜船主題，回查後確認該 TEDx 演講（Doug Dietz, <em>Transforming healthcare for children and their families</em>）中的 Adventure Series 還包含叢林露營、太空船等情境，讓兒童檢查需要鎮靜的比例大幅下降。",
    "t1.c4.artNote": "fig. 03 — 沒有換掉整台機器，卻徹底改變了「害怕」這件事。",

    "t1.c5.kicker": "05 · 課後和老師 Jenson 的那次對話",
    "t1.c5.quote": "「解決一個小的問題並不是壞事——大多數事情，本來就是從小開始的。」",
    "t1.c5.p1":
      "看完核磁共振那部影片後，我鼓起勇氣去問老師一個一直困擾我的問題：每次想解決方案，我都害怕「只挑一個小問題，客群會不會太小、太沒用？」所以我總是忍不住想讓一個解法涵蓋越多問題越好——但結果要嘛變得很空泛，要嘛完全不切實際。",
    "t1.c5.p2":
      "聽完老師那句話，我突然有一種茅塞頓開的感覺。以前我為什麼從來沒有這樣想過？原來很多真正成功的事情，本來就是在不經意間從一個小切口慢慢長出來的，而不是一開始就靠完美的宏大計畫硬算出來。",
    "t1.c5.sign": "— 原來「小」，一點都不丟臉。",

    "t2.title": "重新安放「未來」",
    "t2.subtitle": "關於太廣的本科、焦慮的碩士探索、AI 時代的軟實力，以及學會向外提問。",

    "t2.c1.tag": "選課初衷 · 太廣的困擾",
    "t2.c1.title": "「哪裡都可以走」的自由，有時反而讓人最不知道怎麼選。",
    "t2.c1.p1":
      "其實這堂課對我未來最大的影響，回到我一開始為什麼想選它：我的本科非常廣。當你覺得自己「哪裡都可以走」的時候，最焦慮的反而是不知道哪一條路才是最適合自己的，深怕自己走錯、走冤枉路。當初我想的是，也許能透過這堂課不斷地「收斂」，最後清楚決定我要念什麼碩士。",
    "t2.c1.p2":
      "老師也曾經建議我做一個個人 project，每個禮拜看幾間研究所、了解它的課程與出路。老實說，我沒有真的每週按表操課——但其實那段時間我一直都有在默默查，只是越看越覺得「好像少了一點什麼」。真正讓我有興趣的方向，例如永續設計，又讓我忍不住擔心：這個會不會太空泛了？結果越看越迷茫。",

    "t2.c2.tag": "被安慰到的瞬間",
    "t2.c2.title": "原來不用急著知道全部，而且不只我一個人這麼焦慮。",
    "t2.c2.card1Tag": "課堂分享 · Speaker",
    "t2.c2.card1Title": "「先去工作，之後再決定念什麼碩士。」",
    "t2.c2.card1Body":
      "有一次上台分享的內容提到，他當初其實沒有馬上接著念碩士，而是剛好有機會就先去工作，在真實經歷之後才更清楚自己想要什麼。最後他說，其實不用那麼擔心不知道要幹嘛，順其自然就好。那句話很簡單，卻讓我緊繃了很久的焦慮一下子鬆開了。",
    "t2.c2.card2Tag": "同系討論 · Peers",
    "t2.c2.card2Title": "「原來我們每個人，都在煩惱同一件事。」",
    "t2.c2.card2Body":
      "還有一次課堂活動要討論未來的煩惱，我們那一組剛好都是自己系上的同學。聊著聊著才發現，原來大家心裡卡著的是幾乎一樣的焦慮——不知道該念什麼碩士、不知道這樣選好不好。那一刻我真的被好好安慰到了：迷茫不是我個人的失敗，而是這個階段很真實的風景。",

    "t2.c3.tag": "新的方向 · AI 時代的軟實力",
    "t2.c3.title": "「空泛」的碩士，也許正是這個時代需要的能力。",
    "t2.c3.p1":
      "這學期邊上課邊思考，我慢慢改變了對「太空泛的科系」的偏見。首先，碩士要花很多時間研究一個主題，如果它跟自己的興趣差太遠，其實會非常痛苦——重點應該是「這是不是我真的想要的」。",
    "t2.c3.p2":
      "更重要的是，我開始觀察到：在 AI 時代裡，許多純粹的「硬實力」正逐漸被取代，反而是跨領域思考、同理心、溝通與整合這類「軟實力」變得越來越關鍵。那麼一個看似廣、看似「空泛」的碩士，真的不好嗎？也許恰恰相反——它反而是這個時代非常珍貴的能力。",
    "t2.c3.artNote": "fig. 04 — 寬廣不是缺點，而是跨界與連結的空間。",
    "t2.c3.aaltoTag": "目前認真思考的方向",
    "t2.c3.aaltoDesc":
      "透過這幾個月與自己、同學、老師的對話，我逐漸把目光對焦到芬蘭阿爾托大學的 <strong>Creative Sustainability</strong> 碩士學程——它把設計、商業、科技與永續放進同一個跨領域場域，讓我原本覺得「太廣」的背景，突然變成了一種優勢。在真的決定要不要申請碩士之前，我也開始想把「去 Aalto 交換」當成一次小小的原型測試。",

    "t2.c4.tag": "新的行動力 · 破圈提問",
    "t2.c4.title": "別只問同齡的朋友，去問走得更遠的人。",
    "t2.c4.p1":
      "回頭看課後去找老師 Jenson 聊天那一次，讓我意外發現另一個很重要的盲點：以前遇到問題，我幾乎都只跟身邊的大學生朋友討論。但同一個年齡層、相似的生活圈，看到的觀點難免有它的極限。",
    "t2.c4.p2":
      "那一次稍微被點醒的經驗，讓我覺得未來如果真的卡住、或想聽聽不一樣的思考方式，應該試著主動去問「那個領域更專業的人」或是「不同年齡層的長輩」。就算我本來不認識他們，也可以試著善用社群媒體與陌生開發，鼓起勇氣傳一則禮貌又真誠的訊息，問一個具體的小問題。這是我接下來很想嘗試的新能力。",
    "t2.c4.draftLabel": "我給未來的自己的「第一則陌生開發小草稿」",
    "t2.c4.draftText":
      "「您好！我目前是大四學生，最近正在探索 Aalto 的 Creative Sustainability 和跨領域永續設計。看到您的分享覺得很有啟發，不知道方不方便向您請教一個小問題……？」",

    "conv.eyebrow": "INTERCONNECTEDNESS · 兩條線的交會",
    "conv.title": "其實這兩個主軸，教我的是同一件事。",
    "conv.summary":
      "無論是設計一個錢包、一間令人安心的檢查室，還是設計自己接下來的幾年——它們都不用在一開始就「大而全」、也不用保證零彎路。當我不再用「會不會太小？」「會不會太空？」困住自己，反而終於看見可以踏出去的那一小步。",
    "svg.label1": "TRACK 01 · 設計思考",
    "svg.sub1": "放下「一次涵蓋所有問題」→ 從小物品與痛點開始",
    "svg.label2": "TRACK 02 · 碩士與未來",
    "svg.sub2": "放下「絕對正確的完美路線」→ 接納模糊、向外提問",
    "svg.convTitle": "核心轉變",
    "svg.convSub": "從一個小而真實的起點開始行動",

    "next.eyebrow": "UNFINISHED, HONESTLY · 誠實的未完待續",
    "next.title": "接下來，我願意試試看的 4 件小事",
    "next.sub": "（點一下可以把這份便條紙上的小計畫打勾。）",
    "next.s0Title": "把「去 Aalto 交換」當成一次人生的小型原型測試",
    "next.s0Desc": "親自去確認 Creative Sustainability 到底適不適合自己；也想和那邊的學生聊聊設計思考與永續，看看不同文化背景下的他們是怎麼思考、創新又是怎麼長出來的。",
    "next.s1Title": "傳出一則真誠的陌生開發訊息",
    "next.s1Desc": "試著聯繫 1 位在永續設計、或正在就讀／畢業於 Aalto Creative Sustainability 的學長姐或專家，問一個具體的小問題，跳出同溫層。（這目前是我的理想，不過說實話，真的鼓起勇氣做到應該會過一大段時間吧哈哈。）",
    "next.s2Title": "允許自己帶著「不確定」繼續研究碩士",
    "next.s2Desc": "不用規定自己每週完美打卡，而是保持好奇地多看 Aalto CS 與相關課程，相信直覺與興趣比「聽起來最硬派」更重要。",
    "next.s3Title": "從日常的小痛點行動設計",
    "next.s3Desc": "努力嘗試把目標縮小且貼近自己，例如先從一個今晚就能開始的睡眠小改變做起。（我真心希望我可以改變這個……）",

    "issues.eyebrow": "COMING EDITIONS · 未來的連載計畫",
    "issues.title": "這本手札，想繼續寫下去的下一期",
    "issues.sub": "如果這份網站不只是期末作業，而是我的數位誌，接下來的期數大概會長這樣——",
    "issues.b1": "閱讀中 · NOW",
    "issues.t1": "從模糊到對焦",
    "issues.d1": "這學期的設計思考轉折，以及不再那麼害怕「小」與「不確定」。",
    "issues.f1": "↗ Autumn 2026",
    "issues.b2": "預留中",
    "issues.t2": "真的去研究或申請 Aalto 交換的過程",
    "issues.d2": "把「先交換驗證」從想法變成一步一步的查資料、準備與申請紀錄。",
    "issues.f2": "To be written…",
    "issues.b3": "預留中",
    "issues.t3": "在芬蘭交換時，和當地學生聊設計思考與永續的筆記",
    "issues.d3": "親眼看看那裡的環境與思維方式，記錄不同文化裡「創新」是怎麼長出來的。",
    "issues.f3": "Maybe from Espoo / Helsinki",
    "issues.b4": "預留中",
    "issues.t4": "回頭看當年的「模糊」，最後自己真正走去哪裡了",
    "issues.d4": "給未來自己的一封回信——不管是念了 Creative Sustainability，還是走向一條沒想過的路。",
    "issues.f4": "A letter to future me",

    "footer.title": "感謝這三、四個月裡，每個讓我鬆一口氣與茅塞頓開的瞬間。",
    "footer.thanks":
      "謝謝 Jenson、課堂上的分享者，以及每一位同學——特別是和我一起畫「晚睡女大生」海報的組員們。",
    "footer.signed": "Written & Reflected by",
    "footer.print": "列印 / 存成 PDF 備份",
  },

  en: {
    "meta.title": "From Blurry to Clear — Iris's Design Thinking Reflection Journal",
    "meta.issue": "ISSUE 01 · 2026",
    "meta.authorLabel": "AUTHOR",
    "meta.courseLabel": "COURSE",
    "meta.courseVal": "Design Thinking · Final Reflection",
    "meta.periodLabel": "TIME SPAN",
    "meta.periodVal": "Autumn 2026 · 3–4 Months",
    "meta.formatLabel": "FORMAT",
    "meta.formatVal": "Bilingual Editorial Zine (繁中 / EN)",

    "nav.design": "I. Design",
    "nav.future": "II. Future",
    "nav.convergence": "Intersection",
    "nav.next": "Next Steps",

    "hero.drift1": "Proposals feel hollow",
    "hero.drift2": "Too many open roads",
    "hero.drift3": "Where is the design?",
    "hero.drift4": "Afraid of detours",
    "hero.drift5": "Is sustainability too vague?",
    "hero.drift6": "Do small fixes even matter?",

    "hero.eyebrow": "Final Reflection Zine · 3–4 Months of Evolving",
    "hero.title": "From <em>Blurry</em><br />to <em>Clear</em>",
    "hero.lead":
      "When I enrolled, I hoped this course would hand me one neat, definite answer. Instead, it left me with two quieter, more honest shifts: understanding what “design” actually feels like, and making peace with a future that is still coming into focus.",
    "hero.focusHint": "Adjust the lens to see what sharpened this semester ↘",
    "hero.blurLabel": "Blurry",
    "hero.clearLabel": "Focused",
    "hero.track1": "Re-learning “Design”",
    "hero.track2": "Re-imagining My Future",
    "hero.artNote": "fig. 01 — Framing floating anxieties into tangible, everyday details.",

    "prologue.kicker": "Editor's Note · Before You Read",
    "prologue.text":
      "I didn't want to write a polished story where I completed every weekly habit and suddenly figured out my life. Honestly, I didn't stick to my sleep project, and I didn't research grad schools every single week. Yet those imperfect pauses—paired with class activities, a TEDx talk, and a few simple conversations with Jenson and my peers—genuinely shifted how I see both design and my own future.",

    "t1.title": "Re-learning “Design”",
    "t1.subtitle": "From “isn't this just abstract pitching?” to finally understanding why it's called design thinking.",

    "t1.c1.tag": "Earlier Blind Spot",
    "t1.c1.title": "“I only felt ideation—I couldn't feel the design.”",
    "t1.c1.p1":
      "This wasn't my first encounter with design thinking. Previously, I had mostly seen it used for business pitches or big social-innovation proposals. Everything stayed up in the clouds—we'd brainstorm grand solutions, yet the process felt abstract and hard to actually use.",
    "t1.c1.p2":
      "I kept carrying a quiet doubt: if the output is just a slide deck full of big ideas, where is the “design” in design thinking?",

    "t1.c2.tag": "Empathy Activity · Real Life",
    "t1.c2.title": "We weren't sketching a stranger—we were sketching our late-night selves.",
    "t1.c2.p1":
      "The first moment the method felt close to home was the empathy exercise. My group sketched a persona's day around a problem we all genuinely shared: staying up late, a packed routine, and social pressure.",
    "t1.c2.p2":
      "We drew dark circles under her eyes, chocolate, fries, and a drink—then wrote four earnest goals: fewer than two late-night snacks a week, a fixed sleep schedule, focusing on our own priorities, and staying flexible with daily routines.",
    "t1.c2.honest":
      "To be honest, this was supposed to become my personal development project, and I struggled to actually follow through. Even so, the empathy process was the first time design thinking touched something real in my everyday life.",
    "t1.c2.photoCap": "Class Poster · Late-Night Persona Empathy Map",
    "t1.c2.zoom": "↗ click to zoom",
    "t1.c2.doodle": "* The dark circles under her eyes were painted with suspicious accuracy.",
    "t1.c2.modalCap": "Hand-drawn persona poster from our class empathy activity: a sleep-deprived 4th-year student and 4 realistic goals (created with Max and Luise).",

    "t1.c3.tag": "Wallet Redesign · Turning Point",
    "t1.c3.title": "“Oh—that's why it's called design thinking.”",
    "t1.c3.p1":
      "Another activity that stayed with me was redesigning a wallet to better fit one person's needs. Honestly, the steps were remarkably similar to the business pitches I had done before. The difference was simple: this time, we were redesigning a tangible object.",
    "t1.c3.artNote": "fig. 02 — When the brief moves from an abstract pitch to a physical wallet.",
    "t1.c3.tab1": "Pocket 01 · Before",
    "t1.c3.tab2": "Pocket 02 · The Shift",
    "t1.c3.tab3": "Pocket 03 · Click",
    "t1.c3.panel1": "In business or social-innovation pitches, the problems felt so vast that ideas floated endlessly without feeling grounded.",
    "t1.c3.panel2": "Using almost the same framework on a real wallet meant every sketch responded to a concrete habit and moment in someone's hand.",
    "t1.c3.panel3": "My blind spot clicked into place: I wasn't just ideating anymore—I was actually designing something for someone. That's why it's called design thinking.",

    "t1.c4.tag": "In-Class Video · TEDx Inspiration",
    "t1.c4.title": "Turning a frightening MRI room into a pirate ship adventure.",
    "t1.c4.p1":
      "In class we watched a memorable TEDx talk (Doug Dietz on transforming pediatric healthcare). To a young child, an MRI scanner looks like a terrifying, noisy brick with a hole—so scary that most kids couldn't stay still.",
    "t1.c4.p2":
      "Rather than only re-engineering the hardware, Dietz re-imagined the entire environment through a child's eyes—turning it into a Pirate Island Adventure (alongside other imaginative themes). It hit me hard: design thinking doesn't just stay on sticky notes; it can genuinely soften human fear.",
    "t1.c4.footnote":
      "Note | I remembered the pirate theme vividly; revisiting the talk (Doug Dietz, <em>Transforming healthcare for children and their families</em>) shows his Adventure Series also included themes like jungle camp and spaceships, dramatically reducing the need for pediatric sedation.",
    "t1.c4.artNote": "fig. 03 — The machine stayed the same, yet fear became wonder.",

    "t1.c5.kicker": "05 · After-Class Conversation with Jenson",
    "t1.c5.quote": "“Solving a small problem isn't a bad thing—most things start small.”",
    "t1.c5.p1":
      "After watching the MRI video, I went up to talk to Jenson about a worry I'd been carrying: if I only pick one small problem, isn't the audience too tiny to matter? Because of that fear, I always tried to make one idea solve everything—which inevitably made it vague and unrealistic.",
    "t1.c5.p2":
      "His answer genuinely unlocked something in my head. Why hadn't I thought of it that way before? So many meaningful successes grow unintentionally from one small starting point rather than from a grand master plan.",
    "t1.c5.sign": "— Starting small isn't settling for less.",

    "t2.title": "Re-imagining My Future",
    "t2.subtitle": "Navigating a broad major, grad-school anxiety, soft skills in the AI era, and learning to ask beyond my bubble.",

    "t2.c1.tag": "Why I Enrolled · Too Broad",
    "t2.c1.title": "When you can go “anywhere,” choosing feels heaviest.",
    "t2.c1.p1":
      "The biggest reason I took this course was my undergraduate major: it is remarkably broad. When every door looks open, it becomes surprisingly stressful to pick the “right” one without taking a detour. I hoped this class would help me steadily narrow down my master's degree choice.",
    "t2.c1.p2":
      "Jenson once suggested a personal project where I'd research different master's programs every week. Honestly, I didn't keep up with it weekly—even though I had already been quietly browsing. Still, something always felt missing, and the fields I truly liked—such as sustainable design—made me worry: is this too vague?",

    "t2.c2.tag": "Quiet Moments of Relief",
    "t2.c2.title": "I don't have to rush every answer—and I'm not the only one anxious.",
    "t2.c2.card1Tag": "Presentation · Story",
    "t2.c2.card1Title": "“Work first, then choose a master's later.”",
    "t2.c2.card1Body":
      "One speaker shared that instead of jumping straight into grad school, they took a work opportunity that showed up—and only decided what to study afterward. Their message was simple: you don't need to panic about not knowing yet; let it unfold naturally. It lifted a weight I'd carried for months.",
    "t2.c2.card2Tag": "Department Peers · Discussion",
    "t2.c2.card2Title": "“Wait—we're all carrying the exact same worry.”",
    "t2.c2.card2Body":
      "During a discussion on future dilemmas, everyone in my group happened to be from my own department. Talking openly revealed we were all quietly anxious about what master's to pursue and whether we'd choose wrong. Feeling seen like that was unexpectedly comforting.",

    "t2.c3.tag": "New Lens · Soft Skills in the AI Era",
    "t2.c3.title": "Maybe a “broad” master's is exactly what this era needs.",
    "t2.c3.p1":
      "Little by little, I stopped judging broad fields as lesser. For one, researching a master's topic you don't genuinely care about would be miserable—wanting it matters more than how narrowly defined it sounds.",
    "t2.c3.p2":
      "More importantly, as AI automates more purely technical hard skills, soft skills—cross-disciplinary thinking, empathy, framing messy problems—are becoming indispensable. So is a “vague,” interdisciplinary degree actually a weakness? Perhaps it's precisely the capability this era calls for.",
    "t2.c3.artNote": "fig. 04 — Breadth isn't aimlessness; it's room to connect.",
    "t2.c3.aaltoTag": "The Direction Coming Into Focus",
    "t2.c3.aaltoDesc":
      "Through months of quiet research, peer talks, and Jenson's feedback, I've begun seriously considering Aalto University's <strong>Creative Sustainability</strong> master's programme—an interdisciplinary space bridging design, business, and technology where my broad background suddenly feels like a strength. Before committing to a full degree, I'm even thinking of going on exchange there as a small, real-world prototype.",

    "t2.c4.tag": "New Habit · Reaching Beyond Peers",
    "t2.c4.title": "Don't only ask people your own age.",
    "t2.c4.p1":
      "That after-class talk with Jenson also revealed a social habit I'd overlooked: whenever I felt stuck, I mostly talked to fellow university students. Inside one age group, our perspectives naturally stay limited.",
    "t2.c4.p2":
      "Going forward, if I want fresh perspective, I want to be brave enough to reach out to practitioners, mentors, and people in different stages of life—even strangers—by using social media thoughtfully and sending a polite, sincere message with one small question.",
    "t2.c4.draftLabel": "My first draft cold message for future-me",
    "t2.c4.draftText":
      "“Hi! I'm a senior exploring Aalto's Creative Sustainability and interdisciplinary design. I really resonated with your work—would you be open to answering one quick question when you have a moment?”",

    "conv.eyebrow": "INTERCONNECTEDNESS · Where Both Tracks Meet",
    "conv.title": "Both threads taught me the exact same lesson.",
    "conv.summary":
      "Whether designing a wallet, a less frightening hospital room, or the next few years of my life, nothing has to solve everything at once or guarantee zero detours. Letting go of “too small” and “too vague” is what finally let me take one clear step forward.",
    "svg.label1": "TRACK 01 · Design Thinking",
    "svg.sub1": "Let go of solving everything → start with a real object & pain point",
    "svg.label2": "TRACK 02 · Grad School & Future",
    "svg.sub2": "Let go of one perfect path → embrace uncertainty & ask outward",
    "svg.convTitle": "One Shift",
    "svg.convSub": "Begin with one small, honest step",

    "next.eyebrow": "UNFINISHED, HONESTLY",
    "next.title": "4 Small Experiments I'm Willing to Try Next",
    "next.sub": "(Click to check them off like a pocket note.)",
    "next.s0Title": "Treat an exchange at Aalto as a real-life prototype",
    "next.s0Desc": "Go experience firsthand whether Creative Sustainability truly fits me—and talk with students there about design thinking and sustainability to understand their mindset and how their innovation comes to life.",
    "next.s1Title": "Send one sincere cold message",
    "next.s1Desc": "Reach out to 1 practitioner, alum, or student connected to sustainable design or Aalto Creative Sustainability with one specific question. (That's the ideal, at least—honestly, it'll probably take me quite a while to actually work up the courage, haha.)",
    "next.s2Title": "Explore grad schools without perfectionism",
    "next.s2Desc": "No rigid weekly guilt—keep researching Aalto CS and adjacent programs with genuine curiosity, trusting interest over “safest on paper.”",
    "next.s3Title": "Design small actions for everyday pain points",
    "next.s3Desc": "Try keeping my goals tiny and genuinely close to home—like one small tweak to my sleep starting tonight. (I really, truly hope I can change this one…)",

    "issues.eyebrow": "COMING EDITIONS · Future Zine Roadmap",
    "issues.title": "Where I Want to Take This Journal Next",
    "issues.sub": "If this site lives on beyond a final assignment as my own digital zine, here's how the next issues might unfold—",
    "issues.b1": "NOW READING",
    "issues.t1": "From Blurry to Clear",
    "issues.d1": "One semester of rethinking design, starting small, and making peace with uncertainty.",
    "issues.f1": "↗ Autumn 2026",
    "issues.b2": "RESERVED",
    "issues.t2": "Actually researching & applying for an Aalto exchange",
    "issues.d2": "Turning “test it through exchange” into real steps, notes, and application reflections.",
    "issues.f2": "To be written…",
    "issues.b3": "RESERVED",
    "issues.t3": "Notes from Finland: talking design thinking & sustainability with local students",
    "issues.d3": "Seeing the environment firsthand and learning how innovation takes shape in another culture.",
    "issues.f3": "Maybe from Espoo / Helsinki",
    "issues.b4": "RESERVED",
    "issues.t4": "Looking back at the “blur”—and seeing where I actually ended up",
    "issues.d4": "A reply to my past self, whether that leads to Creative Sustainability or somewhere unexpected.",
    "issues.f4": "A letter to future me",

    "footer.title": "Grateful for every small moment that softened the noise and sharpened my view.",
    "footer.thanks":
      "Thank you to Jenson, the speakers, and my classmates—especially Max and Luise, who created our late-night persona poster with me.",
    "footer.signed": "Written & Reflected by",
    "footer.print": "Print / Save as PDF",
  },
};

let currentLang = "zh";
let currentPocket = "before";

// Declare DOM references before any function call (avoids Temporal Dead Zone errors)
const pocketPanelText = document.getElementById("pocketText");
const pocketKeys = {
  before: "t1.c3.panel1",
  shift: "t1.c3.panel2",
  insight: "t1.c3.panel3",
};
const stepInputs = document.querySelectorAll('#stepsList input[type="checkbox"]');
const stepsFeedback = document.getElementById("stepsFeedback");
const focusRange = document.getElementById("focusRange");
const focusReadout = document.getElementById("focusReadout");
const heroArtFocus = document.getElementById("heroArtFocus");
const driftWords = document.querySelectorAll(".drift-word");
const focusBlurBtn = document.getElementById("focusBlurBtn");
const focusClearBtn = document.getElementById("focusClearBtn");

function updatePocketText(pocketName) {
  currentPocket = pocketName;
  if (!pocketPanelText) return;
  pocketPanelText.style.opacity = "0";
  setTimeout(() => {
    pocketPanelText.textContent = I18N[currentLang][pocketKeys[pocketName]];
    pocketPanelText.style.opacity = "1";
  }, 120);
}

function updateStepsFeedback() {
  if (!stepsFeedback) return;
  const checked = Array.from(stepInputs).filter((i) => i.checked).length;
  if (checked === 0) {
    stepsFeedback.textContent = "";
    return;
  }
  if (currentLang === "zh") {
    const msgs = [
      "",
      "一小步已經開始了 ✓",
      "慢慢對焦中，做得很好 ✓",
      "越來越有輪廓了 ✓",
      "不求完美，先試試看就對了 ✨",
    ];
    stepsFeedback.textContent = msgs[checked];
  } else {
    const msgs = [
      "",
      "One small step marked ✓",
      "Coming gently into focus ✓",
      "Taking real shape now ✓",
      "Not perfect—just honestly trying ✨",
    ];
    stepsFeedback.textContent = msgs[checked];
  }
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "zh";
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-Hant";
  document.title = I18N[currentLang]["meta.title"];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = I18N[currentLang][key];
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    const val = I18N[currentLang][key];
    if (typeof val === "string") {
      el.innerHTML = val;
    }
  });

  // Update SVG labels
  const svgMap = {
    svgLabel1: "svg.label1",
    svgSub1: "svg.sub1",
    svgLabel2: "svg.label2",
    svgSub2: "svg.sub2",
    svgConvTitle: "svg.convTitle",
    svgConvSub: "svg.convSub",
  };
  Object.entries(svgMap).forEach(([id, key]) => {
    const node = document.getElementById(id);
    if (node) node.textContent = I18N[currentLang][key];
  });

  // Update active wallet pocket text
  if (pocketPanelText) {
    pocketPanelText.textContent = I18N[currentLang][pocketKeys[currentPocket]];
    pocketPanelText.style.opacity = "1";
  }

  // Update toggle button states
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isMatch = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });

  // Update checkbox feedback line if active
  updateStepsFeedback();

  // Save preference
  try {
    localStorage.setItem("iris-journal-lang", currentLang);
  } catch (_) {}
}

// Language buttons + URL param support (?lang=en)
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

const urlParams = new URLSearchParams(window.location.search);
const paramLang = urlParams.get("lang");
let savedLang = null;
try {
  savedLang = localStorage.getItem("iris-journal-lang");
} catch (_) {}
applyLanguage(paramLang === "en" || paramLang === "zh" ? paramLang : savedLang || "zh");

/* ==================== BLUR-TO-FOCUS HERO LENS ==================== */
function updateFocusLens(val) {
  const num = Number(val);
  const clarity = num / 100; // 0 = blurry, 1 = sharp

  if (focusReadout) focusReadout.textContent = `${num}%`;

  // Sharpen hero artwork as slider goes right
  if (heroArtFocus) {
    const imgBlur = ((1 - clarity) * 4.5).toFixed(2);
    const scale = (0.97 + clarity * 0.03).toFixed(3);
    heroArtFocus.style.filter = `blur(${imgBlur}px)`;
    heroArtFocus.style.transform = `scale(${scale})`;
  }

  // Calm & soften drifting anxious words as focus increases
  driftWords.forEach((word, i) => {
    const blur = (clarity * 6 + (1 - clarity) * 1.4).toFixed(2);
    const opacity = (0.45 - clarity * 0.34).toFixed(2);
    const driftX = ((i % 2 === 0 ? -1 : 1) * clarity * 28).toFixed(1);
    word.style.filter = `blur(${blur}px)`;
    word.style.opacity = opacity;
    word.style.transform = `translate3d(${driftX}px, 0, 0)`;
  });
}

if (focusRange) {
  updateFocusLens(focusRange.value);
  focusRange.addEventListener("input", (e) => updateFocusLens(e.target.value));
}

if (focusBlurBtn) {
  focusBlurBtn.addEventListener("click", () => {
    focusRange.value = 0;
    updateFocusLens(0);
  });
}

if (focusClearBtn) {
  focusClearBtn.addEventListener("click", () => {
    focusRange.value = 100;
    updateFocusLens(100);
  });
}

// Gentle reading progress hairline
window.addEventListener(
  "scroll",
  () => {
    const doc = document.documentElement;
    const scrolled = window.scrollY;
    const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const progressBar = document.getElementById("progressBar");
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (scrolled / maxScroll) * 100)}%`;
    }
  },
  { passive: true }
);

/* ==================== INTERACTIVE WALLET POCKETS ==================== */
document.querySelectorAll(".pocket-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".pocket-tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    updatePocketText(tab.dataset.pocket);
  });
});

/* ==================== LIGHTBOX MODAL FOR POSTER ==================== */
const openPosterModal = document.getElementById("openPosterModal");
const posterModal = document.getElementById("posterModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

function toggleModal(open) {
  if (!posterModal) return;
  posterModal.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
}

if (openPosterModal) {
  openPosterModal.addEventListener("click", () => toggleModal(true));
  openPosterModal.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleModal(true);
    }
  });
}

if (modalClose) modalClose.addEventListener("click", () => toggleModal(false));
if (modalBackdrop) modalBackdrop.addEventListener("click", () => toggleModal(false));
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && posterModal && !posterModal.hidden) {
    toggleModal(false);
  }
});

/* ==================== CHECKABLE NEXT STEPS ==================== */
stepInputs.forEach((input) => {
  input.addEventListener("change", updateStepsFeedback);
});

/* ==================== PRINT / PDF BACKUP ==================== */
const printBtn = document.getElementById("printBtn");
if (printBtn) {
  printBtn.addEventListener("click", () => window.print());
}

/* ==================== SCROLL REVEAL OBSERVER ==================== */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
