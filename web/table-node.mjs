// 表格白模型節點（2026-12-22 109 件未掛歸類升母：同族 9 件、既有母裝不下）。
// 白模型層：母節點 table＋6 子槽位節點，欄列容量/狀態/數據欄位鎖死。
// 風格層：全吃 --table-* token。寫法統一 renderTable(data,{variant,state})。
// 證據：容量取自家骨架門禁實查 E3（data-table 欄≤8列≤50、comparison 欄2–4列≤20）；
// variant 切分與槽位命名 E4 工程歸納，排 BACKLOG 待真站量測。瀏覽器相容。

export const TABLE_NODE = {
  id: 'table', kind: 'node', category: '白模型節點', label: '表格（母節點）',
  hint: '列欄對齊的數據表：caption＋thead＋tbody＋tfoot；格數須等於欄數（E3 comparison-table）；'
    + '推薦欄 ≤1、首欄可 sticky（E3）；手機橫捲不擠欄（E4）；左線強調禁用（E1）。',
  upstream: 'data{caption,columns[],rows[][],footer} ＋ context{variant,state}',
  version: '1.0.0', deprecated: false,
  dependencies: ['typography'], source: { kind: 'self-research', license: 'self', evidence: 'E3 自家骨架門禁實查＋E4 切分' },
  files: [{ path: 'table-node.mjs', type: 'registry:ui' }],
  dataFields: [
    { name: 'caption', type: 'string', required: false, scope: 'data' },
    { name: 'columns', type: 'array', required: true, scope: 'data' },
    { name: 'rows', type: 'array', required: true, scope: 'data' },
    { name: 'footer', type: 'string', required: false, scope: 'data' },
    { name: 'recommended', type: 'number', required: false, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'standard' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'default' },
    { name: 'sortColumn', type: 'number', required: false, scope: 'context' },
    { name: 'expandedRow', type: 'number', required: false, scope: 'context' },
  ],
  downstream: ['sort', 'expand'],
  variants: ['standard', 'comparison', 'pricing', 'matrix', 'drilldown'],
  states: ['default', 'sorted', 'empty', 'expanded'],
  gates: ['欄 ≤8（E3 data-table）', '列 ≤50（E3）', 'comparison 欄 2–4、列 ≤20、推薦欄 ≤1（E3）',
    '每列格數＝欄數（E3）', '字級 ≥13px 地板（E1）', '左線強調禁用（E1）', 'registry 外表格擋'],
  evidence: '容量門禁 E3 自家實查；variant 切分/槽位命名/手機橫捲 E4',
  cli: { inspect: 'registry node table', list: 'registry nodes' },
};
export const TABLE_SUBNODES = [
  ['caption', '標題槽', '表標題 1 行（E4）', ['static']],
  ['head', '表頭槽', '欄名 ≤8 欄（E3）', ['static', 'sorted']],
  ['body', '表身槽', '列 ≤50（E3）', ['default', 'empty']],
  ['row', '列槽', '一列一紀錄，格數＝欄數（E3）', ['default', 'expanded']],
  ['cell', '格槽', '一格一值，數字右齊（E4）', ['static', 'recommended']],
  ['footer', '表尾槽', '合計/註記 1 列（E4）', ['static', 'empty']],
].map(([slot, label, capacity, states]) => ({
  id: `table.${slot}`, kind: 'node', category: '白模型節點', label: `表格・${label}`,
  parent: 'table', slot, capacity, hint: 'table 母節點子槽位，寫法統一。', states,
  gates: ['字級 ≥13px'], cli: { inspect: `registry node table.${slot}` },
}));
export const TABLE_VARIANT_DEFS = [
  { variant: 'standard', label: '標準資料表', slots: ['caption', 'head', 'body', 'row', 'cell', 'footer'],
    note: 'data-table/store-inventory/commerce-payment-reconcile 掛此，欄≤8列≤50（E3）' },
  { variant: 'comparison', label: '方案比較', slots: ['caption', 'head', 'body', 'row', 'cell'],
    note: 'comparison-table 掛此，欄2–4、推薦欄≤1（E3）' },
  { variant: 'pricing', label: '價格方案', slots: ['caption', 'head', 'body', 'row', 'cell', 'footer'],
    note: 'price-table/pricing-toggle/price-compare-mini 掛此' },
  { variant: 'matrix', label: '權限矩陣', slots: ['caption', 'head', 'body', 'row', 'cell'],
    note: 'role-permissions 掛此，角色≤6權限≤12（E3）' },
  { variant: 'drilldown', label: '下鑽展開', slots: ['caption', 'head', 'body', 'row', 'cell'],
    note: 'drilldown-table 掛此，深度≤3（E3）' },
];
export const TABLE_VARIANT_NODES = TABLE_VARIANT_DEFS.map(d => ({
  id: `table-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `表格・${d.label} variant`, parent: 'table', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderTable(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node table-variant-${d.variant}` },
}));
export const TABLE_NODES = [TABLE_NODE, ...TABLE_SUBNODES, ...TABLE_VARIANT_NODES];
export const TABLE_SKELETON_MAP = {
  'data-table': 'standard', 'store-inventory': 'standard', 'commerce-payment-reconcile': 'standard',
  'comparison-table': 'comparison',
  'price-table': 'pricing', 'pricing-toggle': 'pricing', 'price-compare-mini': 'pricing',
  'role-permissions': 'matrix', 'drilldown-table': 'drilldown',
};
// render/css/token themes 已移 ../render/table-node-render.mjs（批2）；facade 保既有 import
export * from '../render/table-node-render.mjs';
