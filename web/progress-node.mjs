// 進度白模型節點（2026-12-22 Unblast 搜集測試第二件，使用者核准註冊）。
// 標本：Boomerang Free Bootstrap UI Kit（MIT，commit fe67cef），原檔逐件量測，
// 只借機制與參數未搬碼。研究定義見
// workspace/nullnode8/white-model/unblast-test/boomerang/測試報告.md。
// 白模型層：母節點 progress＋6 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外進度條由 white-model-gate 擋（data-node 引用檢查）。
// 風格層：全吃 --progress-* token，換風格只換 token 不動節點樹。
// 寫法統一：同一 renderProgress(data,{variant,size,state})、同一數據欄位、
// 同一 aria 寫法，只差開關槽位（label/percentage/marks/tooltip）。
// 證據：參數 18 條非 E4 14/18＝77.8%（E3 標本量測）；字級三處違 STYLE 紅線
// 已修正（label 10.5→13、heading 14→15、tooltip 11.2→13，E1）；
// 未量測參數逐項標 E4。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const PROGRESS_NODE = {
  id: 'progress', kind: 'node', category: '白模型節點', label: '進度（母節點）',
  hint: 'label 左上＋percentage 右上＋track>bar（E3 標本）；value 0–100、width % 綁定、'
    + 'role=progressbar aria-valuenow/min/max（E3 docs 11 實例同寫法）；'
    + '軌道高四檔 4/10/16/24px（E3 SCSS 定義，範例全 default，尺寸使用未證）；'
    + '字級 label 13/heading 15/pct 16（標本 10.5/14/16，紅線修正 E1）；左線強調禁用（E1）。',
  upstream: 'data{id,label,value,max,marks,tooltip} ＋ context{variant,size,state}',
  version: '1.0.0', deprecated: false,
  dependencies: [], source: { kind: 'specimen', name: 'Boomerang Free Bootstrap UI Kit', license: 'MIT', commit: 'fe67cef', url: 'github.com/webpixels/boomerang-free-bootstrap-ui-kit' },
  files: [{ path: 'progress-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'id', type: 'string', required: false, scope: 'data' }, { name: 'label', type: 'string', required: false, scope: 'data' }, { name: 'value', type: 'number', required: true, scope: 'data', default: 0 },
    { name: 'max', type: 'number', required: false, scope: 'data', default: 100 }, { name: 'marks', type: 'array', required: false, scope: 'data' }, { name: 'tooltip', type: 'string', required: false, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'standard' }, { name: 'size', type: 'string', required: false, scope: 'context', default: 'md' }, { name: 'state', type: 'string', required: false, scope: 'context', default: 'default' },
  ],
  downstream: ['complete'],
  variants: ['standard', 'inverse', 'reading'],
  states: ['default', 'complete'],
  gates: ['value 夾 0–max', 'label ≤16 字（E4）', '字級 ≥13px 地板（E1）',
    'aria progressbar 三值齊', '左線強調禁用（E1）', 'registry 外進度擋'],
  evidence: '參數 18 條非 E4 14/18＝77.8%；E4：狀態集/動畫時長/label字數/顏色語意',
  cli: { inspect: 'registry node progress', list: 'registry nodes' },
};
export const PROGRESS_SUBNODES = [
  { id: 'progress.label', kind: 'node', category: '白模型節點', label: '進度・標籤槽',
    parent: 'progress', slot: 'label', capacity: '≤16 字 1 行（E4），字級 13px（E1 修正，標本 10.5）',
    hint: '左上標籤；reading variant 關閉。', states: ['static', 'empty'],
    gates: ['字級 ≥13px'], cli: { inspect: 'registry node progress.label' } },
  { id: 'progress.percentage', kind: 'node', category: '白模型節點', label: '進度・百分比槽',
    parent: 'progress', slot: 'percentage', capacity: '整數 % 1 組，字級 16px（E3）',
    hint: '右上百分比，由 value/max 推導不另填。', states: ['static'],
    gates: ['與 aria-valuenow 同值'], cli: { inspect: 'registry node progress.percentage' } },
  { id: 'progress.track', kind: 'node', category: '白模型節點', label: '進度・軌道槽',
    parent: 'progress', slot: 'track', capacity: '高 4/10/16/24px 四檔、圓角 4px（E3）',
    hint: 'wrapper 上距 24px、下距 16px（E3）；inverse 深色軌道（E3）。',
    states: ['default', 'inverse'], gates: ['高度只准四檔'],
    cli: { inspect: 'registry node progress.track' } },
  { id: 'progress.bar', kind: 'node', category: '白模型節點', label: '進度・填充槽',
    parent: 'progress', slot: 'bar', capacity: 'width 0–100% 綁 value（E3）',
    hint: 'role=progressbar 掛此；bar 內文字可選（E3 實例 80%/90%）。',
    states: ['partial', 'complete'], gates: ['aria 三值齊', 'value 夾範圍'],
    cli: { inspect: 'registry node progress.bar' } },
  { id: 'progress.marks', kind: 'node', category: '白模型節點', label: '進度・刻度槽',
    parent: 'progress', slot: 'marks', capacity: '左右各 1 組、各 50%（E3）',
    hint: '起訖刻度文字，如 0／目標值。', states: ['static', 'empty'],
    gates: ['≤2 組'], cli: { inspect: 'registry node progress.marks' } },
  { id: 'progress.tooltip', kind: 'node', category: '白模型節點', label: '進度・浮標槽',
    parent: 'progress', slot: 'tooltip', capacity: '短文字 1 組，字級 13px（E1 修正，標本 11.2）',
    hint: 'bar 端點浮標，padding 4/6px、圓角 3px（E3）。', states: ['static', 'empty'],
    gates: ['字級 ≥13px'], cli: { inspect: 'registry node progress.tooltip' } },
];
export const PROGRESS_VARIANT_DEFS = [
  { variant: 'standard', label: '標準', slots: ['label', 'percentage', 'track', 'bar', 'marks', 'tooltip'],
    note: '標本 default；fundraising-progress 掛此' },
  { variant: 'inverse', label: '深色軌道', slots: ['label', 'percentage', 'track', 'bar', 'marks'],
    note: '標本 progress-inverse（E3）；深底頁面用' },
  { variant: 'reading', label: '閱讀細條', slots: ['track', 'bar'],
    note: 'xs 高 4px 無標籤（E4 自家骨架判讀）；reading-progress 掛此' },
];
export const PROGRESS_VARIANT_NODES = PROGRESS_VARIANT_DEFS.map(d => ({
  id: `progress-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `進度・${d.label} variant`, parent: 'progress', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderProgress(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node progress-variant-${d.variant}` },
}));
export const PROGRESS_NODES = [PROGRESS_NODE, ...PROGRESS_SUBNODES, ...PROGRESS_VARIANT_NODES];

/* ---------- 既有進度骨架改掛 progress variant（E4 判讀，骨架本體不動） ---------- */
export const PROGRESS_SKELETON_MAP = {
  'fundraising-progress': 'standard', 'reading-progress': 'reading',
  // 2026-12-22 109 件未掛歸類掛載
  'queue-status': 'standard',
  'groupbuy-deadline': 'standard',
  'commerce-limit-meter': 'standard',
  'poll': 'standard',
};

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/progress-node-render.mjs（批2）；facade 保既有 import
export * from '../render/progress-node-render.mjs';
