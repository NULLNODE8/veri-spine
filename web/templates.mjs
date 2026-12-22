// 模板庫（v12）：完整範本專案，載入前編輯器先快照目前專案可還原。
// 每個範本都是合法 project（過 validateProject 門禁），內容是示範文案，載入後直接改。
// 瀏覽器相容，編輯器與測試共用。
import { TOKEN_DEFAULTS } from './token-params.mjs';
const GATES = { accentAreaMaxPct: 10, minFontPx: 13, narrativeDurationMs: [400, 800],
  strongPerSectionMax: 1, uiDurationMs: [140, 240], weakPerSectionMax: 4 };
const TOKENS = {
  lake: { ...TOKEN_DEFAULTS, bg: '#f6f3ec', surface: '#fffdf8', ink: '#1e2a2b', muted: '#5d6b6c', structure: '#2f6165', accent: '#a75154', radius: 12, smallSize: 14, textSize: 16 },
  forest: { ...TOKEN_DEFAULTS, bg: '#e9eae6', surface: '#f4f5f1', ink: '#1d2420', muted: '#55615a', structure: '#2e5c3f', accent: '#b4552d', radius: 10, smallSize: 14, textSize: 16 },
  navy: { ...TOKEN_DEFAULTS, bg: '#eef0f2', surface: '#ffffff', ink: '#16202c', muted: '#54626f', structure: '#1f3a5f', accent: '#c07f13', radius: 10, smallSize: 14, textSize: 16 },
  roast: { ...TOKEN_DEFAULTS, bg: '#f3ede4', surface: '#fffaf2', ink: '#2b1d14', muted: '#6f5d4f', structure: '#5c3a21', accent: '#a63d2a', radius: 12, smallSize: 14, textSize: 16 },
  gallery: { ...TOKEN_DEFAULTS, bg: '#fafafa', surface: '#ffffff', ink: '#141414', muted: '#5a5a5a', structure: '#141414', accent: '#c8102e', radius: 6, smallSize: 14, textSize: 16 },
  sunny: { ...TOKEN_DEFAULTS, bg: '#fdf6ec', surface: '#ffffff', ink: '#33302a', muted: '#6e675c', structure: '#2f7d6b', accent: '#d96c4f', radius: 14, smallSize: 14, textSize: 16 }
};
const sec = (id, skeleton, density, slots, extra = {}) => ({ id, skeleton, density, slots, ...extra });
const fx = (target, mahou = 'reveal-up', strength = 2, durationMs = 220) => ({ target, mahou, strength, durationMs });
function makeProject({ name, mainAction, palette, fontPair, sections, effects = [], seo = {} }) {
  const nodes = [], edges = [];
  effects.forEach((e, i) => {
    nodes.push({ id: 't' + i, type: 'trigger', kind: 'scroll-into-view' });
    nodes.push({ id: 'fx' + i, type: 'effect', mahou: e.mahou, strength: e.strength, durationMs: e.durationMs });
    edges.push({ from: 't' + i, to: 'fx' + i, target: e.target });
  });
  return {
    version: 2, name,
    brief: { audience: '', mainAction, notDoing: [] },
    direction: { name: palette, fontPair: fontPair ?? '系統黑體', forbidden: [], tokens: { ...TOKENS[palette] } },
    gates: { ...GATES }, seo, collections: [],
    pages: [{ id: 'home', slug: 'index', title: name, sections, effects: { nodes, edges } }]
  };
}

export const TEMPLATES = [
  { id: 'group-buy', label: 'group-buy頁', hint: '商品清單＋末五碼結帳',
    project: () => makeProject({
      name: 'group-buy頁範本', mainAction: '選商品 → 填末五碼 → 送單', palette: 'lake',
      sections: [
        sec('hero', 'hero-giant-type', 'sparse', { brand: '團購小舖', title: '本月精選團', sub: '月底截止，額滿提前關團', meta: '匯款後填末五碼，organizer核銷才成立', linkPage: '', linkText: '', image: '', imageAlt: '', imageCaption: '' }),
        sec('deadline', 'countdown-banner', 'dense', { label: '截止倒數', deadline: '12/28 23:59', note: '逾期不受理追加' }),
        sec('items', 'ledger-list', 'dense', { title: '商品清單', items: [
          { id: 'a', name: '招牌商品', note: '規格可選', price: 880, limit: 30 },
          { id: 'b', name: '人氣小物', note: '顏色隨機', price: 320, limit: 100 },
          { id: 'c', name: '限定組合', note: '售完不補', price: 1280, limit: 15 } ] }),
        sec('breath', 'wabisabi-blank', 'sparse', { line: '買的是喜歡，不是湊單。' }),
        sec('checkout', 'receipt-checkout', 'dense', { title: '結帳收據', cta: '送出訂單', note: '送單後待organizer核銷末五碼' }),
        sec('faq', 'faq-list', 'sparse', { title: '常見問題', faqs: [
          { q: '怎麼付款？', a: '匯款後在結帳區填末五碼。' },
          { q: '多久出貨？', a: '結團後 7–14 天。' } ] })
      ],
      effects: [fx('items'), fx('checkout', 'thermal-receipt', 5, 700)]
    }) },
  { id: 'portfolio', label: '作品集', hint: '圖牆＋編輯段＋引言',
    project: () => makeProject({
      name: '作品集範本', mainAction: '看作品 → 聯絡委託', palette: 'gallery', fontPair: '宋體標題＋黑體內文',
      sections: [
        sec('hero', 'hero-giant-type', 'sparse', { brand: 'STUDIO', title: '設計與影像', sub: '品牌、編輯、展覽視覺', meta: '2021–2026 選作', linkPage: '', linkText: '', image: '', imageAlt: '', imageCaption: '' }, { variant: 'center' }),
        sec('works', 'gallery-grid', 'dense', { title: '選作', tiles: [
          { label: '品牌識別', year: '2026', category: 'BRAND IDENTITY' },
          { label: '書籍裝幀', year: '2025', category: 'BOOK DESIGN' },
          { label: '展覽主視覺', year: '2025', category: 'EXHIBITION' },
          { label: '包裝', year: '2024', category: 'PACKAGE' },
          { label: '海報', year: '2024', category: 'POSTER' },
          { label: '網站', year: '2023', category: 'WEB' }
        ].map(t => ({ ...t, src: '', alt: '', ratio: '4/3' })) }),
        sec('about', 'editorial-split', 'sparse', { title: '關於', body: '把複雜的內容排成一眼看懂的版面，是這幾年一直在做的事。從訪談、結構到最後一格留白，每一步都為讀者省力。', pullquote: '版面是替內容說話的順序。', image: '', imageAlt: '', imageCaption: '', ratio: '4/3' }),
        sec('quotes', 'quote-wall', 'dense', { title: '合作者怎麼說', quotes: [
          { text: '交付快，判斷準。', who: '出版社編輯' },
          { text: '把我們講不清的東西排清楚了。', who: '品牌主理人' } ] }),
        sec('cta', 'footer-cta', 'sparse', { title: '有案子想聊？', cta: '聯絡我', note: '通常兩個工作天內回覆', linkPage: '' }, { variant: 'center' })
      ],
      effects: [fx('works', 'cascade-in', 3, 560), fx('about')]
    }) },
  { id: 'event', label: '活動頁', hint: '時間軸＋報名表單',
    project: () => makeProject({
      name: '活動頁範本', mainAction: '看流程 → 填表報名', palette: 'navy',
      sections: [
        sec('hero', 'hero-giant-type', 'sparse', { brand: 'OPEN DAY', title: '年度開放日', sub: '一整天的分享與實作', meta: '1/18 週六 10:00–17:00', linkPage: '', linkText: '', image: '', imageAlt: '', imageCaption: '' }, { variant: 'dark' }),
        sec('anchor', 'data-anchor', 'dense', { value: '120', label: '名額上限', note: '額滿即關閉報名' }),
        sec('schedule', 'timeline', 'dense', { title: '當天流程', events: [
          { time: '10:00', text: '報到與開場' }, { time: '11:00', text: '主題分享' },
          { time: '14:00', text: '分組實作' }, { time: '16:30', text: '成果發表' } ] }),
        sec('faq', 'faq-list', 'sparse', { title: '參加須知', faqs: [
          { q: '需要帶電腦嗎？', a: '實作環節建議自備。' },
          { q: '可以現場報名嗎？', a: '僅接受事先報名。' } ] }),
        sec('signup', 'form-steps', 'dense', { title: '報名', cta: '送出報名', endpoint: '',
          successMsg: '報名成功，活動前會寄提醒。', errorMsg: '送出失敗，請再試一次。',
          steps: [{ label: '姓名', hint: '真實姓名', type: 'text', required: 'required' },
                  { label: 'Email', hint: 'you@example.com', type: 'email', required: 'required' }] })
      ],
      effects: [fx('schedule'), fx('anchor', 'scale-in', 2, 220)]
    }) },
  { id: 'restaurant', label: '餐廳', hint: '招牌＋菜單＋訂位',
    project: () => makeProject({
      name: '餐廳範本', mainAction: '看菜單 → 訂位', palette: 'roast', fontPair: '全宋體編輯',
      sections: [
        sec('sign', 'vertical-signage', 'sparse', { title: '山外山食堂', body: '巷子裡的小食堂，每天只做一張菜單。食材當天採買，賣完就收。' }),
        sec('menu', 'restaurant-menu', 'dense', { title: '今日菜單', note: '價格含例湯；賣完就收。', mode: 'browse', endpoint: '', items: [
          { name: '炭火雞腿飯', category: '主食', price: 220, detail: '附湯與小菜', tags: '限量', image: '', imageAlt: '', status: 'available' },
          { name: '季節蔬菜盤', category: '主食', price: 160, detail: '依當日市場', tags: '素', image: '', imageAlt: '', status: 'available' },
          { name: '手作布丁', category: '甜點', price: 90, detail: '每日限量 20 顆', tags: '限量', image: '', imageAlt: '', status: 'available' } ] }),
        sec('story', 'editorial-split', 'sparse', { title: '我們的廚房', body: '不追求翻桌率，一桌客人慢慢吃完一頓飯。菜單短，是為了每一道都做得確實。', pullquote: '好吃的標準，是自己敢天天吃。', image: '', imageAlt: '', imageCaption: '', ratio: '4/3' }),
        sec('book', 'form-steps', 'dense', { title: '訂位', cta: '送出訂位', endpoint: '',
          successMsg: '收到訂位，我們會電話確認。', errorMsg: '送出失敗，請改打電話。',
          steps: [{ label: '姓名', hint: '訂位大名', type: 'text', required: 'required' },
                  { label: '電話', hint: '09 開頭', type: 'tel', required: 'required' },
                  { label: '人數', hint: '幾位', type: 'number', required: 'required' }] })
      ],
      effects: [fx('menu'), fx('story', 'fade-in', 2, 220)]
    }) },
  { id: 'namecard', label: '個人名片', hint: '一頁講清你是誰',
    project: () => makeProject({
      name: '個人名片範本', mainAction: '認識我 → 聯絡', palette: 'forest',
      sections: [
        sec('hero', 'hero-giant-type', 'sparse', { brand: 'HELLO', title: '王小明', sub: '產品設計師', meta: '台北・遠端合作', linkPage: '', linkText: '', image: '', imageAlt: '', imageCaption: '' }, { variant: 'center' }),
        sec('skills', 'swiss-grid', 'dense', { title: '專長', cells: [
          { heading: '介面設計', body: '從流程到像素，工具型產品為主。' },
          { heading: '設計系統', body: '元件、tokens 與文件一起交付。' },
          { heading: '原型驗證', body: '先做可點的，再談細節。' } ] }),
        sec('path', 'timeline', 'sparse', { title: '經歷', events: [
          { time: '2023', text: '資深產品設計師' }, { time: '2020', text: '新創團隊第一位設計' },
          { time: '2017', text: '平面設計出身' } ] }),
        sec('cta', 'footer-cta', 'dense', { title: '聊聊合作', cta: '寄信給我', note: 'hello@example.com', linkPage: '' }, { variant: 'center' })
      ],
      effects: [fx('skills', 'cascade-in', 3, 520)]
    }) },
  { id: 'landing', label: '產品落地頁', hint: '價值主張＋價格＋問答',
    project: () => makeProject({
      name: '產品落地頁範本', mainAction: '看價值 → 選方案開始', palette: 'sunny',
      sections: [
        sec('hero', 'hero-giant-type', 'sparse', { brand: 'FLOW', title: '把雜事排成一條線', sub: '小團隊的工作台，不用學新工具', meta: '免費試用 14 天', linkPage: '', linkText: '', image: '', imageAlt: '', imageCaption: '' }),
        sec('anchor', 'data-anchor', 'dense', { value: '-38%', label: '平均會議時間', note: '2026 用戶調查，n=412' }, { variant: 'center' }),
        sec('features', 'swiss-grid', 'dense', { title: '為什麼是它', cells: [
          { heading: '一張看板', body: '所有工作在一頁，狀態一眼看完。' },
          { heading: '自動提醒', body: '截止前自動催，不用人追人。' },
          { heading: '匯出自由', body: '資料隨時整包帶走，不綁架。' } ] }),
        sec('pricing', 'price-table', 'sparse', { title: '方案價格', plans: [
          { name: '個人', price: 'NT$0', note: '先試用' },
          { name: '團隊', price: 'NT$299', note: '每人每月，最常用' },
          { name: '企業', price: '洽談', note: '專屬支援' } ] }),
        sec('quotes', 'quote-wall', 'dense', { title: '用戶怎麼說', quotes: [
          { text: '會議真的變少了。', who: '營運經理' },
          { text: '上手不用教學。', who: '工作室負責人' } ] }),
        sec('faq', 'faq-list', 'sparse', { title: '常見問題', faqs: [
          { q: '可以隨時取消嗎？', a: '可以，資料保留 90 天可匯出。' },
          { q: '有中文客服嗎？', a: '工作日 9–18 點真人回覆。' } ] }),
        sec('cta', 'footer-cta', 'dense', { title: '今天就開始', cta: '免費試用', note: '不用信用卡', linkPage: '' }, { variant: 'dark' })
      ],
      effects: [fx('features'), fx('pricing', 'scale-in', 2, 220), fx('cta', 'magnetic-hover', 2, 200)]
    }) }
];

export function getTemplate(id) {
  const t = TEMPLATES.find(x => x.id === id);
  return t ? JSON.parse(JSON.stringify(t.project())) : null;
}
