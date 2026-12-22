// 清單白模型節點（2026-12-22 使用者「介面還有什麼可以成為節點的」「你自己挑一個」；
// 挑清單 list：卡片的容器、最常用。研究定義見
// workspace/nullnode8/white-model/list/清單白模型.md）。
// 白模型層：母節點 list＋6 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外清單由 white-model-gate 擋（data-node 引用檢查）。
// 風格層：全吃 --list-* token（可沿用 --card-*），換風格只換 token 不動節點樹。
// 寫法統一：同一 renderList(items,{variant})、同一 item 欄位、同一事件寫法，
// 只差開關槽位；product variant 列內直接嵌 card 節點（list 是卡片的容器）。
// 證據：參數 26 條非 E4 16/26＝61.5%（E2 M3 Lists、E1 使用者定、E3 自家骨架實查）；
// 未量測參數逐項標 E4。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const LIST_NODE = {
  id: 'list', kind: 'node', category: '白模型節點', label: '清單（母節點）',
  hint: '介面清單節點：container＋label text 必填、其餘 optional（E2 M3）；'
    + '列三槽 leading/content/trailing，content 最大寬（E2 M3）；'
    + '同類資訊同位置對齊掃讀（E2 M3）；手機格預設 1 欄（E1 使用者定）；'
    + '左線強調禁用（E1），選取/未讀改底色＋字重＋形狀雙編碼。',
  upstream: 'items[{id,title,body,meta,price,image,imageAlt,tags,status,unread,time,actions}] ＋ context{variant,selectedId,groupBy}',
  version: '1.0.0', deprecated: false,
  dependencies: ['card'], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3 Lists＋E3 自家實查' },
  files: [{ path: 'list-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'items', type: 'array', required: true, scope: 'data' }, { name: 'items[].id', type: 'string', required: false, scope: 'data' }, { name: 'items[].title', type: 'string', required: true, scope: 'data' },
    { name: 'items[].body', type: 'string', required: false, scope: 'data' }, { name: 'items[].meta', type: 'string', required: false, scope: 'data' }, { name: 'items[].price', type: 'number', required: false, scope: 'data' },
    { name: 'items[].image', type: 'string', required: false, scope: 'data' }, { name: 'items[].imageAlt', type: 'string', required: false, scope: 'data' }, { name: 'items[].tags', type: 'array', required: false, scope: 'data' },
    { name: 'items[].status', type: 'string', required: false, scope: 'data' }, { name: 'items[].unread', type: 'boolean', required: false, scope: 'data' }, { name: 'items[].time', type: 'string', required: false, scope: 'data' },
    { name: 'items[].actions', type: 'array', required: false, scope: 'data' }, { name: 'variant', type: 'string', required: false, scope: 'context' }, { name: 'selectedId', type: 'string', required: false, scope: 'context' },
    { name: 'groupBy', type: 'string', required: false, scope: 'context' },
  ],
  downstream: ['open', 'select', 'action', 'qty-change', 'load-more', 'retry'],
  variants: ['product', 'order', 'message', 'generic'],
  states: ['default', 'loading', 'empty', 'error', 'selected', 'disabled', 'end'],
  gates: ['container 必填', '列標題 ≤1 行截斷（E4）', 'supporting ≤2 行（E2 1–3 行取 2，E4 收斂）',
    'trailing ≤2 件（E4）', '觸控目標 ≥44px（E1/E3；M3 48dp E2）',
    '手機 1 欄（E1）', '空/載入/錯誤態必備', '左線強調禁用（E1）', 'registry 外清單擋'],
  evidence: '參數 26 條非 E4 16/26＝61.5%；E4：標題1行/trailing≤2/列高三檔/分組上限/載入骨架列數等',
  cli: { inspect: 'registry node list', list: 'registry nodes' },
};
export const LIST_SUBNODES = [
  { id: 'list.header', kind: 'node', category: '白模型節點', label: '清單・標頭槽',
    parent: 'list', slot: 'header', capacity: '標題 ≤1 行＋計數 ≤1＋動作 ≤2（E4）',
    hint: '清單標題/總數/排序篩選入口；無標頭可關。',
    states: ['static', 'with-count'], gates: ['動作 ≤2（E4）'],
    cli: { inspect: 'registry node list.header' } },
  { id: 'list.group', kind: 'node', category: '白模型節點', label: '清單・分組槽',
    parent: 'list', slot: 'group', capacity: '分組標題 ≤1 行、組數 ≤12（E4）',
    hint: 'subheader 分組（E2 M3）；菜單分類/日期分組共用。',
    states: ['static', 'collapsed'], gates: ['組數 ≤12（E4）'],
    cli: { inspect: 'registry node list.group' } },
  { id: 'list.item', kind: 'node', category: '白模型節點', label: '清單・列槽',
    parent: 'list', slot: 'item', capacity: '列高 56/72/88 三檔（E2 M3 1/2/3 行）',
    hint: '一列一 item；product variant 列內嵌 card 節點，其餘列式三槽。',
    states: ['default', 'hover', 'focus', 'pressed', 'selected', 'disabled', 'unread'],
    gates: ['觸控 ≥44px', '整列主動作 1 個（E2 APG 精神）'],
    cli: { inspect: 'registry node list.item' } },
  { id: 'list.leading', kind: 'node', category: '白模型節點', label: '清單・前導槽',
    parent: 'list', slot: 'leading', capacity: '頭像/icon/縮圖/勾選 1 件，寬 < content（E2）',
    hint: 'leading 對齊掃讀錨點（E2 M3）；訊息頭像、商品縮圖、訂單狀態 icon。',
    states: ['avatar', 'icon', 'image', 'checkbox', 'placeholder'], gates: ['圖片須 alt'],
    cli: { inspect: 'registry node list.leading' } },
  { id: 'list.content', kind: 'node', category: '白模型節點', label: '清單・內容槽',
    parent: 'list', slot: 'content', capacity: '標題 ≤1 行、supporting ≤2 行、meta ≤1（E2/E4）',
    hint: 'label＋supporting＋overline/meta（E2 M3 anatomy）；最大寬槽。',
    states: ['static', 'unread-bold'], gates: ['標題截斷不換行擴高（E4）'],
    cli: { inspect: 'registry node list.content' } },
  { id: 'list.trailing', kind: 'node', category: '白模型節點', label: '清單・尾隨槽',
    parent: 'list', slot: 'trailing', capacity: '價格/時間/徽章/動作 ≤2 件（E4）',
    hint: 'trailing text 補充 meta：價格、數量、日期（E2 M3）；stepper 44px。',
    states: ['price', 'time', 'badge', 'action', 'stepper'], gates: ['≤2 件（E4）', '觸控 ≥44px'],
    cli: { inspect: 'registry node list.trailing' } },
  { id: 'list.state', kind: 'node', category: '白模型節點', label: '清單・狀態槽',
    parent: 'list', slot: 'state', capacity: 'empty/loading/error/end 各 1 態（E3 自家骨架）',
    hint: '空清單/載入骨架/錯誤重試/到底；不留白框（E1）。',
    states: ['empty', 'loading', 'error', 'end'], gates: ['三態必備、錯誤須 retry 動作'],
    cli: { inspect: 'registry node list.state' } },
];
export const LIST_VARIANT_DEFS = [
  { variant: 'product', label: '商品清單', slots: ['header', 'group', 'item', 'state'],
    note: '列內嵌 card product/list；shop-grid/restaurant-menu/wishlist 掛此' },
  { variant: 'order', label: '訂單清單', slots: ['header', 'item', 'leading', 'content', 'trailing', 'state'],
    note: '狀態 icon＋編號/金額/狀態徽章；commerce-order-status-list/order-tracking 掛此' },
  { variant: 'message', label: '訊息清單', slots: ['header', 'group', 'item', 'leading', 'content', 'trailing', 'state'],
    note: '頭像＋未讀雙編碼＋時間；message-list 掛此' },
  { variant: 'generic', label: '通用清單', slots: ['header', 'group', 'item', 'leading', 'content', 'trailing', 'state'],
    note: '文章/下載/課程/收藏列式；article-list/download-list/course-playlist 掛此' },
];
export const LIST_VARIANT_NODES = LIST_VARIANT_DEFS.map(d => ({
  id: `list-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `清單・${d.label} variant`, parent: 'list', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderList(items,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node list-variant-${d.variant}` },
}));
export const LIST_NODES = [LIST_NODE, ...LIST_SUBNODES, ...LIST_VARIANT_NODES];

/* ---------- 既有清單骨架改掛 list variant（單一真值對照表，E4 判讀） ----------
   骨架本體 render 不動（寫法不變），registry 讀此表標 parentListNode/listVariant。
   盤點口徑：registry 179 骨架中 id/label 含清單/列表/訂單/訊息/商品/菜單/目錄/排行
   實查 21 件；其中 shop-grid/restaurant-menu 同時掛 card（容器與卡片雙親，合理）。 */
export const LIST_SKELETON_MAP = {
  'shop-grid': 'product', 'restaurant-menu': 'product', 'wishlist-grid': 'product',
  'quick-view': 'product', 'service-menu': 'product',
  'commerce-order-status-list': 'order', 'commerce-purchase-list': 'order',
  'order-tracking': 'order', 'ledger-list': 'order',
  'message-list': 'message',
  'article-list': 'generic', 'download-list': 'generic', 'course-playlist': 'generic',
  'bookmark-list': 'generic', 'faq-list': 'generic', 'works-list': 'generic',
  'card-list': 'generic', 'audio-player': 'generic', 'page-toc': 'generic',
  'menu-category-nav': 'generic', 'waitlist-block': 'generic',
  // 2026-12-22 109 件未掛歸類掛載
  'coupon-code': 'generic',
  'member-tiers': 'generic',
  'event-roster': 'generic',
  'qr-display': 'generic',
  'legal-page': 'generic',
  'points-redeem': 'product',
  'gift-card': 'product',
  'address-book': 'generic',
  'return-policy-block': 'generic',
  'task-queue': 'generic',
  'audit-log': 'generic',
  'approval-queue': 'generic',
  'fee-disclosure': 'order',
  'refund-policy-block': 'generic',
  'comment-thread': 'message',
  'commerce-admin-queue': 'generic',
  'commerce-shortage-refund': 'order',
  'meme-layer-list': 'generic',
  'notification-center': 'message',
  'cart-drawer': 'order',
  'order-confirmation': 'order',
};

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/list-node-render.mjs（批2）；facade 保既有 import
export * from '../render/list-node-render.mjs';
