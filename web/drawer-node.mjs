// 抽屜白模型節點（2026-12-22 109 件未掛歸類升母：同族 7 件）。
// 邊緣滑出面板，與 modal 差在非置中、寬≤480px（E3 drawer-sheet）。
// 證據：容量 E3（行動≤2、購物車品項≤20、後台欄位≤12）；切分 E4 排 BACKLOG。

export const DRAWER_NODE = {
  id: 'drawer', kind: 'node', category: '白模型節點', label: '抽屜（母節點）',
  hint: '邊緣滑出面板：backdrop＋panel>header/body/footer，寬 ≤480px（E3 drawer-sheet）；'
    + '行動 ≤2（E3）；關閉觸控 ≥44px（E1）；左線禁用（E1）。',
  upstream: 'data{title,body,actions[{id,label}]} ＋ context{variant,state}',
  version: '1.0.0', deprecated: false,
  dependencies: ['button', 'list'], source: { kind: 'self-research', license: 'self', evidence: 'E3 自家骨架門禁實查＋E4 切分' },
  files: [{ path: 'drawer-node.mjs', type: 'registry:ui' }],
  dataFields: [
    { name: 'title', type: 'string', required: true, scope: 'data' },
    { name: 'body', type: 'string', required: false, scope: 'data' },
    { name: 'actions', type: 'array', required: false, scope: 'data' },
    { name: 'actions[].id', type: 'string', required: false, scope: 'data' },
    { name: 'actions[].label', type: 'string', required: true, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'standard' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'closed' },
    { name: 'side', type: 'string', required: false, scope: 'context', default: 'right' },
    { name: 'width', type: 'number', required: false, scope: 'context', default: 480 },
  ],
  downstream: ['close', 'action'],
  variants: ['standard', 'cart', 'detail', 'tool', 'panel'],
  states: ['closed', 'open'],
  gates: ['title 必填', '寬 ≤480px（E3）', '行動 ≤2（E3）', '關閉觸控 ≥44px（E1）',
    '字級 ≥13px（E1）', '左線禁用（E1）', 'registry 外抽屜擋'],
  evidence: '容量門禁 E3 自家實查；variant 切分/槽位命名 E4',
  cli: { inspect: 'registry node drawer', list: 'registry nodes' },
};
export const DRAWER_SUBNODES = [
  ['backdrop', '遮罩槽', '全屏 1 層（E4）', ['hidden', 'shown']],
  ['panel', '面板槽', '寬 ≤480px（E3）', ['closed', 'open']],
  ['header', '標題槽', 'title＋close（E4）', ['static']],
  ['body', '內容槽', '清單/表單/詳情（E4）', ['static', 'scroll']],
  ['footer', '動作槽', '行動 ≤2（E3）', ['static', 'empty']],
].map(([slot, label, capacity, states]) => ({
  id: `drawer.${slot}`, kind: 'node', category: '白模型節點', label: `抽屜・${label}`,
  parent: 'drawer', slot, capacity, hint: 'drawer 母節點子槽位，寫法統一。', states,
  gates: ['字級 ≥13px'], cli: { inspect: `registry node drawer.${slot}` },
}));
export const DRAWER_VARIANT_DEFS = [
  { variant: 'standard', label: '標準抽屜', slots: ['backdrop', 'panel', 'header', 'body', 'footer'],
    note: 'drawer-sheet 掛此，行動≤2寬≤480（E3）' },
  { variant: 'cart', label: '購物車抽屜', slots: ['backdrop', 'panel', 'header', 'body', 'footer'],
    note: 'cart-drawer 掛此，品項≤20（E3），與 list 共用' },
  { variant: 'detail', label: '詳情抽屜', slots: ['backdrop', 'panel', 'header', 'body', 'footer'],
    note: 'detail-drawer-admin 掛此，欄位≤12（E3）' },
  { variant: 'tool', label: '工具抽屜', slots: ['backdrop', 'panel', 'header', 'body'],
    note: 'meme-tool-drawer/meme-export-sheet 掛此' },
  { variant: 'panel', label: '通知客服面板', slots: ['backdrop', 'panel', 'header', 'body', 'footer'],
    note: 'notification-center/support-chat 掛此，每頁≤1（E3）' },
];
export const DRAWER_VARIANT_NODES = DRAWER_VARIANT_DEFS.map(d => ({
  id: `drawer-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `抽屜・${d.label} variant`, parent: 'drawer', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderDrawer(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node drawer-variant-${d.variant}` },
}));
export const DRAWER_NODES = [DRAWER_NODE, ...DRAWER_SUBNODES, ...DRAWER_VARIANT_NODES];
export const DRAWER_SKELETON_MAP = {
  'drawer-sheet': 'standard', 'cart-drawer': 'cart', 'detail-drawer-admin': 'detail',
  'meme-tool-drawer': 'tool', 'meme-export-sheet': 'tool',
  'notification-center': 'panel', 'support-chat': 'panel',
};
// render/css/token themes 已移 ../render/drawer-node-render.mjs（批2）；facade 保既有 import
export * from '../render/drawer-node-render.mjs';
