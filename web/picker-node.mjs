// 選擇器白模型節點（2026-12-22 109 件未掛歸類升母：同族 9 件）。
// 選項格單選/多選：可選/已選/已滿/停用四態，aria-pressed 雙編碼。
// 證據：容量取自家骨架門禁 E3（時段≤24、座位≤120、軸≤2每軸≤8）；切分 E4 排 BACKLOG。
export const CAPACITY = { option: 24, time: 24, person: 12, tier: 6, seat: 120, date: 12 };

export const PICKER_NODE = {
  id: 'picker', kind: 'node', category: '白模型節點', label: '選擇器（母節點）',
  hint: '選項格選擇：label＋options 格＋helper；已選底色＋字重雙編碼（E1），'
    + '已滿/售完停用不可選（E3 variant-picker）；觸控 ≥44px（E1）；左線禁用（E1）。',
  upstream: 'data{label,options[{id,label,meta,disabled}],selectedId,helper} ＋ context{variant,state}',
  version: '1.0.0', deprecated: false,
  dependencies: ['button', 'typography'], source: { kind: 'self-research', license: 'self', evidence: 'E3 自家骨架門禁實查＋E4 切分' },
  files: [{ path: 'picker-node.mjs', type: 'registry:ui' }],
  dataFields: [
    { name: 'label', type: 'string', required: true, scope: 'data' },
    { name: 'options', type: 'array', required: true, scope: 'data' },
    { name: 'options[].id', type: 'string', required: true, scope: 'data' },
    { name: 'options[].label', type: 'string', required: true, scope: 'data' },
    { name: 'options[].meta', type: 'string', required: false, scope: 'data' },
    { name: 'options[].disabled', type: 'boolean', required: false, scope: 'data' },
    { name: 'selectedId', type: 'string', required: false, scope: 'data' },
    { name: 'helper', type: 'string', required: false, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'option' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'default' },
  ],
  downstream: ['select'],
  variants: ['option', 'time', 'person', 'tier', 'seat', 'date'],
  states: ['default', 'selected', 'full', 'disabled'],
  gates: ['label 必填', '選項容量依 variant（E3：time≤24/person≤12/tier≤6/seat≤120）',
    '已滿停用不可選（E3）', '觸控 ≥44px（E1）', '字級 ≥13px（E1）', '左線禁用（E1）', 'registry 外選擇器擋'],
  evidence: '容量門禁 E3 自家實查；variant 切分/槽位命名 E4',
  cli: { inspect: 'registry node picker', list: 'registry nodes' },
};
export const PICKER_SUBNODES = [
  ['label', '標籤槽', '選擇題目 1 行（E4）', ['static']],
  ['options', '選項格槽', '格狀排列，手機 1 欄起（E1）', ['default', 'full']],
  ['option', '選項槽', '一格一選項，觸控 ≥44px（E1）', ['default', 'selected', 'disabled']],
  ['selected', '已選槽', '已選底色＋字重雙編碼（E1）', ['empty', 'selected']],
  ['helper', '輔助槽', '規則/剩餘說明 1 行（E4）', ['static', 'empty']],
].map(([slot, label, capacity, states]) => ({
  id: `picker.${slot}`, kind: 'node', category: '白模型節點', label: `選擇器・${label}`,
  parent: 'picker', slot, capacity, hint: 'picker 母節點子槽位，寫法統一。', states,
  gates: ['字級 ≥13px'], cli: { inspect: `registry node picker.${slot}` },
}));
export const PICKER_VARIANT_DEFS = [
  { variant: 'option', label: '規格選項', slots: ['label', 'options', 'option', 'selected', 'helper'],
    note: 'variant-picker/meme-sticker-picker/meme-style-presets 掛此，軸≤2每軸≤8（E3）' },
  { variant: 'time', label: '時段格', slots: ['label', 'options', 'option', 'selected', 'helper'],
    note: 'pickup-time-picker/time-slot-picker 掛此，時段≤24（E3）' },
  { variant: 'person', label: '人員選擇', slots: ['label', 'options', 'option', 'selected', 'helper'],
    note: 'staff-picker 掛此，人員≤12（E3）' },
  { variant: 'tier', label: '票種等級', slots: ['label', 'options', 'option', 'selected', 'helper'],
    note: 'ticket-tier-picker 掛此，票種≤6（E3）' },
  { variant: 'seat', label: '座位格', slots: ['label', 'options', 'option', 'selected', 'helper'],
    note: 'seat-picker 掛此，座位≤120、最多選1–8（E3）' },
  { variant: 'date', label: '日期區間', slots: ['label', 'options', 'option', 'selected', 'helper'],
    note: 'date-range-picker 掛此，預設區間≤5（E3）' },
];
export const PICKER_VARIANT_NODES = PICKER_VARIANT_DEFS.map(d => ({
  id: `picker-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `選擇器・${d.label} variant`, parent: 'picker', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderPicker(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node picker-variant-${d.variant}` },
}));
export const PICKER_NODES = [PICKER_NODE, ...PICKER_SUBNODES, ...PICKER_VARIANT_NODES];
export const PICKER_SKELETON_MAP = {
  'variant-picker': 'option', 'meme-sticker-picker': 'option', 'meme-style-presets': 'option',
  'pickup-time-picker': 'time', 'time-slot-picker': 'time',
  'staff-picker': 'person', 'ticket-tier-picker': 'tier', 'seat-picker': 'seat',
  'date-range-picker': 'date',
};
// render/css/token themes 已移 ../render/picker-node-render.mjs（批2）；facade 保既有 import
export * from '../render/picker-node-render.mjs';
