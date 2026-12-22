// 導覽白模型節點（2026-12-22 使用者定介面節點樹，照 card/list 同法）。
// 研究定義見 workspace/nullnode8/white-model/nav/導覽白模型.md。
// 白模型層：母節點 nav＋6 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外導覽由 white-model-gate 擋（data-node 引用檢查）。
// 風格層：全吃 --nav-* token，換風格只換 token 不動節點樹。
// 寫法統一：同一 renderNav(items,{variant})、同一 item 欄位、同一事件寫法，
// 只差開關槽位（brand/search/action/group）與排列方向。
// 證據：參數 29 條非 E4 19/29＝65.5%（E2 M3/APG/Ant、E1 使用者定、E3 自家骨架實查）；
// 未量測參數逐項標 E4。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const NAV_NODE = {
  id: 'nav', kind: 'node', category: '白模型節點', label: '導覽（母節點）',
  hint: '介面導覽節點：nav landmark＋aria-label 區分多個 nav、目前頁 aria-current="page"（E2 APG）；'
    + '底部導覽 3–5 目的地、icon＋label 必顯（E2 M3）；tabs 管頁內相關內容、nav 管不同頁（E2 M3）；'
    + 'Ant Menu 分 top/side、selectedKeys＋disabled（E2）；左線強調禁用含 scrollspy（E1），'
    + 'active 改底色＋字重＋形狀（pill/底標）雙編碼。',
  upstream: 'items[{id,label,href,icon,badge,disabled,group}] ＋ context{variant,activeId,brand,actions,search}',
  version: '1.0.0', deprecated: false,
  dependencies: [], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3/APG/Ant＋E3 自家實查' },
  files: [{ path: 'nav-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'items', type: 'array', required: true, scope: 'data' }, { name: 'items[].id', type: 'string', required: true, scope: 'data' }, { name: 'items[].label', type: 'string', required: true, scope: 'data' },
    { name: 'items[].href', type: 'string', required: false, scope: 'data' }, { name: 'items[].icon', type: 'string', required: false, scope: 'data' }, { name: 'items[].badge', type: 'number', required: false, scope: 'data' },
    { name: 'items[].disabled', type: 'boolean', required: false, scope: 'data' }, { name: 'items[].group', type: 'string', required: false, scope: 'data' }, { name: 'variant', type: 'string', required: false, scope: 'context' },
    { name: 'activeId', type: 'string', required: false, scope: 'context' }, { name: 'brand', type: 'string', required: false, scope: 'context' }, { name: 'actions', type: 'array', required: false, scope: 'context' },
    { name: 'search', type: 'boolean', required: false, scope: 'context', default: false },
  ],
  downstream: ['navigate', 'select', 'action', 'search', 'page-change'],
  variants: ['topbar', 'sidebar', 'bottom-tabs', 'breadcrumb', 'tabs', 'pagination', 'footer'],
  states: ['default', 'hover', 'focus', 'active', 'disabled', 'badge'],
  gates: ['aria-label 必填（多 nav 區分，E2 APG）', '目前頁恰 1、aria-current="page"（E2/E3）',
    'bottom-tabs 3–5 項（E2 M3）', 'topbar 連結 ≤6、CTA 恰 1（E3 site-header）',
    'sidebar 項目 1–30（E3）', 'breadcrumb 1–6、末項目前頁非連結（E2/E3）',
    'tabs 2–8（E3）', 'pagination 頁碼顯示 ≤7（E3）',
    '觸控目標 ≥44px（E1/E3；M3 48dp E2）', '字級地板 13px（E1）',
    '左線強調禁用含 scrollspy（E1）', 'registry 外導覽擋'],
  evidence: '參數 29 條非 E4 19/29＝65.5%；E4：action≤2/search 位置/徽章上限/尺寸間距/variant 切分等',
  cli: { inspect: 'registry node nav', list: 'registry nodes' },
};
export const NAV_SUBNODES = [
  { id: 'nav.brand', kind: 'node', category: '白模型節點', label: '導覽・品牌槽',
    parent: 'nav', slot: 'brand', capacity: '品牌名 ≤1 行＋logo ≤1（E4）',
    hint: 'topbar/sidebar 品牌錨點；bottom-tabs/breadcrumb/tabs/pagination 關閉。',
    states: ['static'], gates: ['品牌連結回首頁（E4）'],
    cli: { inspect: 'registry node nav.brand' } },
  { id: 'nav.item', kind: 'node', category: '白模型節點', label: '導覽・項目槽',
    parent: 'nav', slot: 'item', capacity: '依 variant：bottom 3–5（E2）/topbar ≤6（E3）/sidebar ≤30（E3）/tabs 2–8（E3）',
    hint: '一項一目的地；label 必填、href 目的地；Ant items key/label（E2）。',
    states: ['default', 'hover', 'focus', 'active', 'disabled'],
    gates: ['label 必填', 'active 恰 1', '觸控 ≥44px'],
    cli: { inspect: 'registry node nav.item' } },
  { id: 'nav.icon', kind: 'node', category: '白模型節點', label: '導覽・圖示槽',
    parent: 'nav', slot: 'icon', capacity: 'icon ≤1/項（E2 M3 anatomy）',
    hint: 'bottom-tabs icon＋label 必顯、不准 icon-only（E2 M3）；active 實心/非 active 線框（E2）。',
    states: ['outline', 'filled-active'], gates: ['icon-only 禁（bottom，E2）'],
    cli: { inspect: 'registry node nav.icon' } },
  { id: 'nav.badge', kind: 'node', category: '白模型節點', label: '導覽・徽章槽',
    parent: 'nav', slot: 'badge', capacity: 'small/large badge ≤1/項（E2 M3 anatomy）；數字上限 99+（E4）',
    hint: '未讀/待辦計數；雙編碼不靠顏色單獨分辨。',
    states: ['dot', 'count'], gates: ['≤1/項（E2）'],
    cli: { inspect: 'registry node nav.badge' } },
  { id: 'nav.action', kind: 'node', category: '白模型節點', label: '導覽・動作槽',
    parent: 'nav', slot: 'action', capacity: 'CTA 恰 1（E3 site-header）；次要動作 ≤2（E4）',
    hint: 'topbar 右側 CTA/登入；不與導覽項目混排搶峰值。',
    states: ['default', 'hover', 'focus'], gates: ['CTA 恰 1（E3）', '觸控 ≥44px'],
    cli: { inspect: 'registry node nav.action' } },
  { id: 'nav.search', kind: 'node', category: '白模型節點', label: '導覽・搜尋槽',
    parent: 'nav', slot: 'search', capacity: '搜尋入口 ≤1（E4）',
    hint: 'topbar/sidebar 搜尋入口；手機收 icon 入口（E4）。',
    states: ['collapsed', 'expanded'], gates: ['≤1（E4）', '輸入字級 ≥16px（E1 紅線）'],
    cli: { inspect: 'registry node nav.search' } },
];
export const NAV_VARIANT_DEFS = [
  { variant: 'topbar', label: '頂欄導覽', slots: ['brand', 'item', 'badge', 'action', 'search'],
    note: 'Ant top navigation（E2）；site-header 掛此，連結 ≤6＋CTA 恰 1（E3）' },
  { variant: 'sidebar', label: '側欄導覽', slots: ['brand', 'item', 'icon', 'badge', 'search'],
    note: 'Ant side navigation 多層結構（E2）；sidebar-nav/page-toc 掛此，active 禁左線改底色 pill（E1）' },
  { variant: 'bottom-tabs', label: '手機底部導覽', slots: ['item', 'icon', 'badge'],
    note: 'M3 navigation bar 3–5 目的地、icon＋label、active pill indicator（E2）；自家尚無骨架（缺口）' },
  { variant: 'breadcrumb', label: '麵包屑', slots: ['item'],
    note: 'APG：nav＋ol＋末項 aria-current 非連結、分隔符 CSS 畫（E2）；breadcrumb-nav 掛此' },
  { variant: 'tabs', label: '標籤頁', slots: ['item', 'badge'],
    note: '頁內相關內容切換（E2 M3）；APG tablist/aria-selected/roving tabindex（E2）；tabs-panel/menu-category-nav 掛此' },
  { variant: 'pagination', label: '分頁', slots: ['item'],
    note: '頁碼顯示 ≤7（E3）；pagination/series-nav 掛此，上下頁＋目前頁 aria-current' },
  { variant: 'footer', label: '頁尾地圖', slots: ['brand', 'item'],
    note: '2026-12-22 109 件歸類新增；site-footer 掛此，欄≤4每欄連結≤6（E3）' },
];
export const NAV_VARIANT_NODES = NAV_VARIANT_DEFS.map(d => ({
  id: `nav-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `導覽・${d.label} variant`, parent: 'nav', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderNav(items,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node nav-variant-${d.variant}` },
}));
export const NAV_NODES = [NAV_NODE, ...NAV_SUBNODES, ...NAV_VARIANT_NODES];

/* ---------- 既有導覽骨架改掛 nav variant（單一真值對照表，E4 判讀） ----------
   骨架本體 render 不動（寫法不變），registry 讀此表標 parentNavNode/navVariant。
   盤點口徑：registry 179 骨架中導覽語意實查 8 件；page-toc/menu-category-nav
   同時掛 list（目錄既是清單也是導覽，雙親合理）；site-footer 為頁尾地圖、
   filter-sidebar 為篩選非導覽，未掛（E4 判讀，見白模型 md）。 */
export const NAV_SKELETON_MAP = {
  'site-header': 'topbar',
  'sidebar-nav': 'sidebar', 'page-toc': 'sidebar',
  'breadcrumb-nav': 'breadcrumb',
  'tabs-panel': 'tabs', 'menu-category-nav': 'tabs',
  'pagination': 'pagination', 'series-nav': 'pagination',
  // 2026-12-22 109 件未掛歸類掛載
  'site-footer': 'footer',
  'legal-page': 'sidebar',
};

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/nav-node-render.mjs（批2）；facade 保既有 import
export * from '../render/nav-node-render.mjs';
