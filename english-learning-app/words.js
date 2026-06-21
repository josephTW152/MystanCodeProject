// 單字資料庫 Vocabulary database
// 每個單字: { word, phonetic, pos(詞性), zh(中文), example(英文例句), exampleZh(例句中文) }
const WORD_DECKS = {
  basic: {
    name: "基礎 1000 字",
    words: [
      { word: "apple", phonetic: "/ˈæpəl/", pos: "n.", zh: "蘋果", example: "I eat an apple every morning.", exampleZh: "我每天早上吃一顆蘋果。" },
      { word: "beautiful", phonetic: "/ˈbjuːtɪfəl/", pos: "adj.", zh: "美麗的", example: "The sunset is beautiful tonight.", exampleZh: "今晚的日落很美。" },
      { word: "courage", phonetic: "/ˈkɜːrɪdʒ/", pos: "n.", zh: "勇氣", example: "It takes courage to admit a mistake.", exampleZh: "承認錯誤需要勇氣。" },
      { word: "decide", phonetic: "/dɪˈsaɪd/", pos: "v.", zh: "決定", example: "We need to decide where to go.", exampleZh: "我們需要決定要去哪裡。" },
      { word: "effort", phonetic: "/ˈefərt/", pos: "n.", zh: "努力", example: "Success requires a lot of effort.", exampleZh: "成功需要許多努力。" },
      { word: "friendly", phonetic: "/ˈfrendli/", pos: "adj.", zh: "友善的", example: "Our new neighbor is very friendly.", exampleZh: "我們的新鄰居非常友善。" },
      { word: "grow", phonetic: "/ɡroʊ/", pos: "v.", zh: "成長；種植", example: "Plants grow faster in summer.", exampleZh: "植物在夏天長得比較快。" },
      { word: "honest", phonetic: "/ˈɒnɪst/", pos: "adj.", zh: "誠實的", example: "She is always honest with her friends.", exampleZh: "她對朋友總是很誠實。" },
      { word: "improve", phonetic: "/ɪmˈpruːv/", pos: "v.", zh: "改善", example: "Reading can improve your English.", exampleZh: "閱讀可以改善你的英文。" },
      { word: "journey", phonetic: "/ˈdʒɜːrni/", pos: "n.", zh: "旅程", example: "Life is a long journey.", exampleZh: "人生是一段漫長的旅程。" },
      { word: "knowledge", phonetic: "/ˈnɒlɪdʒ/", pos: "n.", zh: "知識", example: "Knowledge is power.", exampleZh: "知識就是力量。" },
      { word: "language", phonetic: "/ˈlæŋɡwɪdʒ/", pos: "n.", zh: "語言", example: "English is an international language.", exampleZh: "英文是一種國際語言。" },
    ],
  },
  daily: {
    name: "日常生活",
    words: [
      { word: "breakfast", phonetic: "/ˈbrekfəst/", pos: "n.", zh: "早餐", example: "I usually skip breakfast on weekends.", exampleZh: "我週末通常不吃早餐。" },
      { word: "umbrella", phonetic: "/ʌmˈbrelə/", pos: "n.", zh: "雨傘", example: "Take an umbrella; it might rain.", exampleZh: "帶把傘吧，可能會下雨。" },
      { word: "neighbor", phonetic: "/ˈneɪbər/", pos: "n.", zh: "鄰居", example: "My neighbor helped me move.", exampleZh: "我的鄰居幫我搬家。" },
      { word: "appointment", phonetic: "/əˈpɔɪntmənt/", pos: "n.", zh: "約會；預約", example: "I have a doctor's appointment at three.", exampleZh: "我三點有一個看醫生的預約。" },
      { word: "grocery", phonetic: "/ˈɡroʊsəri/", pos: "n.", zh: "雜貨", example: "We need to buy some groceries.", exampleZh: "我們需要買一些雜貨。" },
      { word: "commute", phonetic: "/kəˈmjuːt/", pos: "v./n.", zh: "通勤", example: "My commute takes about an hour.", exampleZh: "我通勤大約要一個小時。" },
      { word: "relax", phonetic: "/rɪˈlæks/", pos: "v.", zh: "放鬆", example: "I like to relax after work.", exampleZh: "我喜歡在下班後放鬆。" },
      { word: "schedule", phonetic: "/ˈskedʒuːl/", pos: "n./v.", zh: "行程；安排", example: "My schedule is full this week.", exampleZh: "我這週的行程滿檔。" },
    ],
  },
  business: {
    name: "商務職場",
    words: [
      { word: "deadline", phonetic: "/ˈdedlaɪn/", pos: "n.", zh: "截止期限", example: "We must meet the deadline.", exampleZh: "我們必須趕上截止期限。" },
      { word: "negotiate", phonetic: "/nɪˈɡoʊʃieɪt/", pos: "v.", zh: "談判；協商", example: "They negotiated a better price.", exampleZh: "他們談到了更好的價格。" },
      { word: "colleague", phonetic: "/ˈkɒliːɡ/", pos: "n.", zh: "同事", example: "My colleagues are very supportive.", exampleZh: "我的同事都很支持我。" },
      { word: "efficient", phonetic: "/ɪˈfɪʃənt/", pos: "adj.", zh: "有效率的", example: "This is a more efficient method.", exampleZh: "這是一個更有效率的方法。" },
      { word: "strategy", phonetic: "/ˈstrætədʒi/", pos: "n.", zh: "策略", example: "We need a new marketing strategy.", exampleZh: "我們需要新的行銷策略。" },
      { word: "client", phonetic: "/ˈklaɪənt/", pos: "n.", zh: "客戶", example: "The client approved the proposal.", exampleZh: "客戶批准了這份提案。" },
      { word: "revenue", phonetic: "/ˈrevənuː/", pos: "n.", zh: "收入；營收", example: "Revenue grew by ten percent.", exampleZh: "營收成長了百分之十。" },
      { word: "manage", phonetic: "/ˈmænɪdʒ/", pos: "v.", zh: "管理", example: "She manages a team of ten.", exampleZh: "她管理一個十人的團隊。" },
    ],
  },
};
