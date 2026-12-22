// 時間軸白模型節點（2026-12-22 109 件未掛歸類升母：同族 8 件）。
// 有序節點 done/current/todo 三態；強調靠底色字重形狀，左線禁用（E1）。
// 證據：容量 E3（agenda 場次1–40、checkout 步驟2–6、scene≤12）；切分 E4 排 BACKLOG。
export const CAPACITY = { vertical: 40, steps: 12, schedule: 40, scene: 12 };

export const TIMELINE_NODE = {
  id: 'timeline', kind: 'node', category: '白模型節點', label: '時間軸（母節點）',
  hint: '有序節點串：rail＋node＋content＋meta；done/current/todo 三態，目前恰 1（E3 checkout-steps）；'
    + '強調底色＋字重＋圓點形狀，左線禁用（E1）。',
  upstream: 'items[{id,title,meta,body,status}] ＋ context{variant,currentId}',
  version: '1.0.0', deprecated: false,
  dependencies: ['typography'], source: { kind: 'self-research', license: 'self', evidence: 'E3 自家骨架門禁實查＋E4 切分' },
  files: [{ path: 'timeline-node.mjs', type: 'registry:ui' }],
  dataFields: [
    { name: 'items', type: 'array', required: true, scope: 'data' },
    { name: 'items[].id', type: 'string', required: false, scope: 'data' },
    { name: 'items[].title', type: 'string', required: true, scope: 'data' },
    { name: 'items[].meta', type: 'string', required: false, scope: 'data' },
    { name: 'items[].body', type: 'string', required: false, scope: 'data' },
    { name: 'items[].status', type: 'string', required: false, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'vertical' },
    { name: 'currentId', type: 'string', required: false, scope: 'context' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'default' },
  ],
  downstream: ['select'],
  variants: ['vertical', 'steps', 'schedule', 'scene'],
  states: ['done', 'current', 'todo'],
  gates: ['目前節點恰 ≤1（E3）', '容量依 variant（E3：schedule≤40/scene≤12/steps 2–6 起）',
    '字級 ≥13px（E1）', '左線禁用（E1）', 'registry 外時間軸擋'],
  evidence: '容量門禁 E3 自家實查；variant 切分/槽位命名 E4',
  cli: { inspect: 'registry node timeline', list: 'registry nodes' },
};
export const TIMELINE_SUBNODES = [
  ['rail', '軸線槽', '節點連接線 1 條（E4）', ['static']],
  ['node', '節點槽', '一節點一圓點，形狀雙編碼（E1）', ['done', 'current', 'todo']],
  ['content', '內容槽', '標題＋說明（E4）', ['static']],
  ['meta', '時間槽', '時間/日期 1 組（E4）', ['static', 'empty']],
  ['state', '狀態槽', 'done/current/todo（E3）', ['done', 'current', 'todo']],
].map(([slot, label, capacity, states]) => ({
  id: `timeline.${slot}`, kind: 'node', category: '白模型節點', label: `時間軸・${label}`,
  parent: 'timeline', slot, capacity, hint: 'timeline 母節點子槽位，寫法統一。', states,
  gates: ['字級 ≥13px'], cli: { inspect: `registry node timeline.${slot}` },
}));
export const TIMELINE_VARIANT_DEFS = [
  { variant: 'vertical', label: '直式時間軸', slots: ['rail', 'node', 'content', 'meta', 'state'],
    note: 'timeline/process-timeline/repair-tracking 掛此' },
  { variant: 'steps', label: '步驟指示', slots: ['rail', 'node', 'content', 'state'],
    note: 'process-steps/checkout-steps 掛此，步驟2–6（E3）' },
  { variant: 'schedule', label: '議程章節', slots: ['rail', 'node', 'content', 'meta', 'state'],
    note: 'agenda/course-chapters 掛此，場次1–40（E3）' },
  { variant: 'scene', label: '場景時間軸', slots: ['rail', 'node', 'content', 'meta'],
    note: 'scenebuilder-scene-timeline 掛此，場景≤12（E3）' },
];
export const TIMELINE_VARIANT_NODES = TIMELINE_VARIANT_DEFS.map(d => ({
  id: `timeline-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `時間軸・${d.label} variant`, parent: 'timeline', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderTimeline(items,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node timeline-variant-${d.variant}` },
}));
export const TIMELINE_NODES = [TIMELINE_NODE, ...TIMELINE_SUBNODES, ...TIMELINE_VARIANT_NODES];
export const TIMELINE_SKELETON_MAP = {
  'timeline': 'vertical', 'process-timeline': 'vertical', 'repair-tracking': 'vertical',
  'process-steps': 'steps', 'checkout-steps': 'steps',
  'agenda': 'schedule', 'course-chapters': 'schedule',
  'scenebuilder-scene-timeline': 'scene',
};
// render/css/token themes 已移 ../render/timeline-node-render.mjs（批2）；facade 保既有 import
export * from '../render/timeline-node-render.mjs';
