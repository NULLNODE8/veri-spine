// 卡片白模型節點（2026-12-22 使用者「先做做看」；研究定義見
// workspace/nullnode8/white-model/card/卡片白模型.md）。
// 白模型層：母節點 card＋5 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外卡片由 white-model-gate 擋。風格層：全吃 --card-* token，
// 換風格只換 token 不動節點樹。證據：參數 24 條非 E4 15/24＝62.5%，
// 未量測參數逐項標 E4（actions≤3、密度三檔、media ratio 預設等）。
// 瀏覽器相容（無 Node API），編輯器/編譯器/示範頁共用同一份。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const CARD_NODE = {
  id: 'card', kind: 'node', category: '白模型節點', label: '卡片（母節點）',
  hint: '介面卡片節點：container 必填其餘槽 optional（E2 M3/Ant）；'
    + '整卡可點照 APG：主 link/button＋pointer 整卡，禁止整卡塞進 button（E2）；'
    + 'selected 非原生須雙編碼（E2）；手機格預設 1 欄（E1 使用者定）。',
  upstream: 'item{id,title,price,compareAt,image,imageAlt,meta,tags,status,stock,limit} ＋ context{mode,density,selected}',
  version: '1.0.0', deprecated: false,
  dependencies: [], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3/Ant＋E3 自家實查' },
  files: [{ path: 'card-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'id', type: 'string', required: false, scope: 'data' }, { name: 'title', type: 'string', required: true, scope: 'data' }, { name: 'price', type: 'number', required: false, scope: 'data' },
    { name: 'compareAt', type: 'number', required: false, scope: 'data' }, { name: 'image', type: 'string', required: false, scope: 'data' }, { name: 'imageAlt', type: 'string', required: false, scope: 'data' },
    { name: 'meta', type: 'string', required: false, scope: 'data' }, { name: 'tags', type: 'array', required: false, scope: 'data' }, { name: 'status', type: 'string', required: false, scope: 'data' },
    { name: 'stock', type: 'number', required: false, scope: 'data' }, { name: 'limit', type: 'number', required: false, scope: 'data' }, { name: 'mode', type: 'string', required: false, scope: 'context' },
    { name: 'density', type: 'string', required: false, scope: 'context' }, { name: 'selected', type: 'boolean', required: false, scope: 'context', default: false },
  ],
  downstream: ['open', 'select', 'action', 'qty-change', 'expand'],
  variants: ['product', 'list', 'media', 'stat', 'person', 'form', 'summary'],
  states: ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading',
    'empty', 'selected', 'soldout', 'expanded'],
  gates: ['container 必填', '標題 ≤2 行', 'tags ≤5 種', 'actions ≤3（E4 待裁）',
    'overlay 標記 ≤1', '觸控目標 ≥44px', '手機格預設 1 欄（E1）',
    '左線強調禁用（E1）', 'registry 外卡片擋'],
  evidence: '參數 24 條非 E4 15/24＝62.5%；E4：actions≤3/密度三檔/media ratio/columns',
  cli: { inspect: 'registry node card', list: 'registry nodes' },
};
export const CARD_SUBNODES = [
  { id: 'card.media', kind: 'node', category: '白模型節點', label: '卡片・媒體槽',
    parent: 'card', slot: 'media', capacity: 'ratio 4/5·1/1·3/4·4/3（E4）',
    hint: '圖片/影片/佔位磚；無圖中性佔位、標記只留狀態徽章（E3）。',
    states: ['image', 'placeholder'], gates: ['圖片須 alt'],
    cli: { inspect: 'registry node card.media' } },
  { id: 'card.header', kind: 'node', category: '白模型節點', label: '卡片・標題槽',
    parent: 'card', slot: 'header', capacity: 'headline ≤2 行、subhead ≤1、extra ≤1（E2）',
    hint: 'headline＋subhead＋extra/overflow（E2 M3/Ant）。',
    states: ['static'], gates: ['標題 ≤2 行'],
    cli: { inspect: 'registry node card.header' } },
  { id: 'card.content', kind: 'node', category: '白模型節點', label: '卡片・內容槽',
    parent: 'card', slot: 'content', capacity: 'body ≤3 行、tags ≤5 種（E3/E4）',
    hint: 'body＋meta＋tags。', states: ['static', 'empty'],
    gates: ['tags ≤5 種'], cli: { inspect: 'registry node card.content' } },
  { id: 'card.footer', kind: 'node', category: '白模型節點', label: '卡片・動作槽',
    parent: 'card', slot: 'footer', capacity: 'actions ≤3（E4 待裁）、stepper 44px（E2/E3）',
    hint: 'actions＋共用 stepper（44px、數量 20px、到頂停）。',
    states: ['idle', 'qty-changed', 'limit-reached', 'soldout'],
    gates: ['actions ≤3（E4）', '觸控 ≥44px'],
    cli: { inspect: 'registry node card.footer' } },
  { id: 'card.overlay', kind: 'node', category: '白模型節點', label: '卡片・標記槽',
    parent: 'card', slot: 'overlay', capacity: '標記 ≤1、強調面積 ≤1%（E3）',
    hint: 'badge/status/overflow；一卡一枚（售完>低庫存>折扣）。',
    states: ['badge', 'soldout', 'low-stock', 'discount'],
    gates: ['標記 ≤1'], cli: { inspect: 'registry node card.overlay' } },
];
/* ---------- variant 子節點（2026-12-22 延伸：7 variant 補齊） ----------
   同一母節點不同組法：寫法統一不變——同一 renderCard(item,{variant})、
   同一 item 欄位、同一槽位命名、同一事件寫法，只差開關槽位。 */
export const CARD_VARIANT_DEFS = [
  { variant: 'product', label: '產品卡', slots: ['media', 'header', 'content', 'footer', 'overlay'],
    note: 'media＋價格＋stepper；shop-grid/wishlist/recent/quick/room 掛此' },
  { variant: 'list', label: '清單卡（菜單）', slots: ['media', 'header', 'content', 'footer', 'overlay'],
    note: '列式 media 縮小＋tags＋加入；restaurant-menu/card-list/article 掛此' },
  { variant: 'media', label: '圖牆卡', slots: ['media', 'header', 'content', 'overlay'],
    note: 'media 為主、footer 關；gallery/works/related 掛此' },
  { variant: 'stat', label: '指標卡', slots: ['header', 'content', 'footer'],
    note: 'media 關、value 大字；kpi/weather 掛此' },
  { variant: 'person', label: '人物卡', slots: ['media', 'header', 'content', 'footer'],
    note: 'media 圓形頭像；author/team/speaker 掛此' },
  { variant: 'form', label: '表單卡', slots: ['header', 'content', 'footer'],
    note: 'media 關、content 放 fields（欄位 >4 禁用 E4）；既有 19 件無此型，COMMERCE/MEME 設定卡掛此' },
  { variant: 'summary', label: '摘要卡', slots: ['header', 'content', 'footer'],
    note: 'media 關、content 放 rows 明細＋總額；scenebuilder-award 掛此，COMMERCE 待辦/查單掛此' },
];
export const CARD_VARIANT_NODES = CARD_VARIANT_DEFS.map(d => ({
  id: `card-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `卡片・${d.label} variant`, parent: 'card', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderCard(item,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node card-variant-${d.variant}` },
}));
export const CARD_NODES = [CARD_NODE, ...CARD_SUBNODES, ...CARD_VARIANT_NODES];

/* ---------- 既有 19 件卡片骨架改掛 card variant（單一真值對照表） ----------
   骨架本體 render 不動（寫法不變），registry 讀此表標 parentNode/cardVariant；
   對應為依骨架 label/slots 判讀，屬 E4 歸納、未逐件量測（見延伸報告）。 */
export const CARD_SKELETON_MAP = {
  'shop-grid': 'product', 'restaurant-menu': 'list', 'card-list': 'list',
  'gallery-grid': 'media', 'works-list': 'media', 'weather-card': 'stat',
  'author-card': 'person', 'kpi-delta-card': 'stat', 'wishlist-grid': 'product',
  'recent-viewed': 'product', 'quick-view': 'product',
  'related-articles': 'media', 'article-list': 'list', 'team-members': 'person',
  'speaker-grid': 'person', 'review-wall': 'list', 'locations': 'list',
  'room-booking': 'product', 'scenebuilder-award-reveal': 'summary',
  // 2026-12-22 109 件未掛歸類掛載
  'receipt-checkout': 'summary',
  'data-anchor': 'stat',
  'swiss-grid': 'list',
  'empty-state': 'summary',
  'contact-card': 'person',
  'ticket-pass': 'summary',
  'state-block': 'summary',
  'order-confirmation': 'summary',
  'case-metrics-band': 'stat',
  'booking-summary': 'summary',
  'checkin-qr': 'summary',
};

/* ---------- COMMERCE／MEME 卡片認親（掛同一母節點，E4 判讀） ----------
   COMMERCE 15 件：commerce-元件全清單.md 帶 Card id 實查（Discard 按鈕不計）；
   MEME 8 種：meme-meme-nullnode8-v4.html card class 實查。
   認親只登記對照、不改兩家原檔寫法；示範頁以同一 renderCard 重組證明同寫法。 */
export const CARD_EXTERNAL_MAP = [
  ...[['homeGroupListCard', 'list'], ['openCatCard', 'form'],
    ['openPublishCard', 'summary'], ['todoCard', 'list'],
    ['todoMainCard', 'summary'], ['projGlobalStageCard', 'summary'],
    ['projCatCard', 'form'], ['productAdminCard', 'product'],
    ['shopAdminCard', 'form'], ['slotLinksCards', 'list'],
    ['linkCards', 'list'], ['syncWizardCard', 'form'],
    ['presetDeepCard', 'form'], ['trackCard', 'summary'],
    ['surpriseCard', 'summary']]
    .map(([id, variant]) => ({ source: 'COMMERCE', id, variant, parent: 'card' })),
  ...[['card', 'form'], ['preset-card', 'media'], ['modal-card', 'form'],
    ['layer-card', 'list'], ['layer-opt-card', 'list'],
    ['project-card', 'media'], ['tpl-card', 'media'], ['v10-drag-card', 'media']]
    .map(([id, variant]) => ({ source: 'MEME', id, variant, parent: 'card' })),
];

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/card-node-render.mjs（批2）；facade 保既有 import
export * from '../render/card-node-render.mjs';
