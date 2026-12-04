// 網站內容集中在這裡，改文字只需要改這個檔案。
// 標記「TODO」的是 Facebook 上找不到、需要教練確認的暫定內容。

export const site = {
  name: '周教練桌球教室',
  city: '台中',
  tagline: '來打桌球，三個月看得見改變',
  audience: '4 歲以上兒童到成人',
  trial: '第一次免費 30 分鐘試上',
};

export const coach = {
  // TODO：確認正式寫法（臉書姓名為「周郁鎧」，貼文另寫作「周郁凱」）
  name: '周郁鎧',
  title: '周教練桌球教室 創辦人・桌球教練・乒乓球體育老師',
  education: '國立台灣體育大學（台中）',
  philosophy: [
    '姿勢可以慢慢修，練久了，身體自然會越來越順、越來越協調。',
    '從基本功、球感訓練開始，慢慢建立專注力、自信與運動習慣。',
    '只要父母耐得住、孩子站得住，三個月後，我們一起驗收孩子的進步與成長。',
  ],
  // 來源：教練 Facebook 上的證書照片（2026/10–11 貼文）與使用者提供的授權素材
  credentials: [
    '2005 巴西世界輪椅暨截肢者運動會（世界盃）中華代表隊桌球教練，選手共獲 9 金 7 銀 4 銅，賽後隨代表隊獲總統召見',
    '2004 義大利艾特納盃殘障桌球公開賽 中華代表隊教練',
    '行政院體育委員會 學校專任運動教練證書（桌球・初級）',
    '國立臺灣體育學院 競技運動學系 兼任教師（2005–2006）',
  ] as string[],
};

export const contact = {
  mobile: '0928-674958',
  landline: '04-24716395', // TODO：確認是否仍在使用
  line: 'https://line.me/ti/p/IpjBhjOjoR', // TODO：確認連結有效
  facebook: 'https://www.facebook.com/profile.php?id=100054586802493',
  threads: 'https://www.threads.com/@tabletennischou',
};

export const venues = [
  {
    name: '精誠教室',
    district: '西區',
    address: '台中市西區精誠二十三街30號3樓',
    mapsName: '周教練 桌球教室本部',
    // 營業時間取自 Google 地圖（2026-12-03）
    hours: [
      ['週一', '19:00–20:30'],
      ['週二', '休息'],
      ['週三', '19:00–20:30'],
      ['週四', '休息'],
      ['週五', '19:00–20:30'],
      ['週六', '10:00–11:30'],
      ['週日', '休息'],
    ],
  },
  {
    name: '河南教室',
    district: '西屯區',
    address: '台中市西屯區河南路一段160號之1 B1',
    mapsName: '周教練桌球教室河南分部',
    // 營業時間取自 Google 地圖（2026-12-03）。週四 Google 上寫到隔天 09:00，應是誤植，待確認
    hours: [
      ['週一', '休息'],
      ['週二', '19:00–21:00'],
      ['週三', '19:00–20:30'],
      ['週四', '19:00 起（待確認）'],
      ['週五', '19:00–20:30'],
      ['週六', '15:30–17:30'],
      ['週日', '09:30–11:30、14:00–15:30'],
    ],
  },
];

export const sellingPoints = [
  { title: '技術小專長', desc: '桌球是孩子能帶著走一輩子的運動專長。' },
  { title: '升學加分', desc: '比賽成績與運動專長，也是升學的一條路。' },
  { title: '簡單好玩', desc: '從球感遊戲開始，沒打過的孩子也能很快上手。' },
];

export const courses = [
  {
    name: '個別班',
    who: '想快速進步、準備比賽的學員',
    desc: '一對一教學，依程度與目標安排內容。',
    price: '', // TODO：價格
  },
  {
    name: '團體課',
    who: '4 歲以上兒童、親子與家庭',
    desc: '每日開放，可依孩子時間自由安排；歡迎家庭同樂、團體報名。',
    price: '', // TODO：價格
  },
  {
    name: '寒暑假班',
    who: '放假想多練的孩子',
    desc: '寒暑假期間加開課程，開課前公告。',
    price: '',
  },
];

export const pricing = {
  points: [
    '以買卡為主，來才扣課，不用固定上課時間。',
    '買卡有優惠，買團課送課，買個別課也會送。',
  ],
  // TODO：卡片堂數、價格、使用期限
  detail: '',
};

export const recommendedPace = '建議每週 3 次以上、每次 90 分鐘以上，三個月驗收成果。';

export const trialSteps = [
  '電話或 LINE 預約',
  '免費 30 分鐘試上',
  '教練依程度建議課程',
  '買卡開始上課',
];

// 新的成績加在最前面。來源：教練 Facebook 與 Threads 貼文。
// date 留空代表貼文上沒寫日期，待教練補上。
export const results = [
  {
    date: '2026-11-28',
    event: '2026 城市少年青少年桌球排名挑戰賽 台南站',
    group: '男生 U9 個人賽',
    student: '石允碩',
    rank: '第五名',
  },
  {
    date: '2026-11-28',
    event: '2026 城市少年青少年桌球排名挑戰賽 台南站',
    group: 'U9 單打',
    student: '葉恩碩',
    rank: '第五名',
  },
  {
    date: '2026-10-25',
    event: '2026 BMTT 未來之星全民桌球聯賽 雲林總決賽',
    group: '男生 U10 組',
    student: '石允碩',
    rank: '第五名',
  },
  {
    date: '',
    event: '未來之星全國桌球賽',
    group: '個人賽',
    student: '教室學員',
    rank: '第三名',
  },
  {
    date: '',
    event: '全國樂活盃桌球賽',
    group: '國小組 個人賽',
    student: '洪翊展',
    rank: '第三名',
  },
  {
    date: '',
    event: '全國樂活盃桌球賽',
    group: '國小組 個人賽',
    student: '石允碩',
    rank: '第三名',
  },
];

export const reviews = {
  summary: 'Google 地圖 4.7 顆星（131 則評論）・Facebook 粉專 100% 推薦（19 則評論）',
  // 使用前請確認評論者同意，或只引用不具名的內容
  items: [
    { text: '環境很舒適，教練很有耐心。沒打過的寶寶很開心，還有其他同齡的孩子一起玩中學、學中玩。', who: '小一新生家長' },
    { text: '場地佳，老少咸宜。', who: '學員' },
  ],
};

export const faq = [
  { q: '幾歲可以開始學？', a: '4 歲以上就可以，成人也歡迎。' },
  { q: '要自己準備球拍嗎？', a: '試上時不用，教練會提供。' }, // TODO：確認
  { q: '要穿什麼？', a: '運動服與室內運動鞋。' }, // TODO：確認
  { q: '家長可以陪同嗎？', a: '可以，也歡迎全家一起報名。' },
  { q: '課卡有使用期限嗎？', a: '請洽教練。' }, // TODO
];

export const nav = [
  { href: '', label: '首頁' },
  { href: 'about/', label: '關於教練' },
  { href: 'courses/', label: '課程與收費' },
  { href: 'results/', label: '學員成果' },
  { href: 'news/', label: '教練動態' },
  { href: 'contact/', label: '聯絡預約' },
];
