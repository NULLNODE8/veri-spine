// 彈窗白模型節點（2026-12-22 Unblast 搜集測試，使用者核准註冊）。
// 標本：Boomerang Free Bootstrap UI Kit（MIT，commit fe67cef），原檔逐件量測，
// 只借機制與參數未搬碼。研究定義見
// workspace/nullnode8/white-model/unblast-test/boomerang/modal-測試報告.md。
// 白模型層：母節點 modal＋5 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外彈窗由 white-model-gate 擋（data-node 引用檢查）。
// 風格層：全吃 --modal-* token，換風格只換 token 不動節點樹。
// 寫法統一：同一 renderModal(data,{variant,size,state})、同一數據欄位、
// 同一事件 data-event="close/action"，只差開關槽位（header/body/footer）。
// 證據：參數 23 條非 E4 18/23＝78.3%（E3 標本量測）；標本缺陷已修：
// aria-labelledby 指 title（標本指自己）、轉場 300→240ms（UI 上限 E1）、
// color 整面染色只收 danger 一型（強調面積紅線 E1）；E4 逐項標。
// 行為邊界：Esc/點 backdrop/focus trap 屬 runtime，本節點只定結構與事件標記，
// 標本 JS 未檢視不宣稱。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const MODAL_NODE = {
  id: 'modal', kind: 'node', category: '白模型節點', label: '彈窗（母節點）',
  hint: 'backdrop＋dialog>content>header/body/footer（E3 標本）；寬 300/500/800px、'
    + '內距 24/20px、圓角 6px、遮罩黑 .3、z 1040/1050（E3）；'
    + 'role=dialog aria-modal、labelledby 指 title（修標本缺陷）；'
    + '轉場 240ms ease-out 0% 過衝（標本 300ms，UI 上限修正 E1）；左線強調禁用（E1）。',
  upstream: 'data{id,title,body,actions[{id,label,variant}]} ＋ context{variant,size,state}',
  version: '1.0.0', deprecated: false,
  dependencies: ['button'], source: { kind: 'specimen', name: 'Boomerang Free Bootstrap UI Kit', license: 'MIT', commit: 'fe67cef', url: 'github.com/webpixels/boomerang-free-bootstrap-ui-kit' },
  files: [{ path: 'modal-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'id', type: 'string', required: false, scope: 'data' }, { name: 'title', type: 'string', required: true, scope: 'data' }, { name: 'body', type: 'string', required: false, scope: 'data' },
    { name: 'actions', type: 'array', required: false, scope: 'data' }, { name: 'actions[].id', type: 'string', required: false, scope: 'data' }, { name: 'actions[].label', type: 'string', required: true, scope: 'data' },
    { name: 'actions[].variant', type: 'string', required: false, scope: 'data' }, { name: 'variant', type: 'string', required: false, scope: 'context', default: 'standard' }, { name: 'size', type: 'string', required: false, scope: 'context', default: 'md' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'open' },
  ],
  downstream: ['close', 'action'],
  variants: ['standard', 'centered', 'fluid', 'danger'],
  states: ['closed', 'open'],
  gates: ['title 必填', 'footer 動作 ≤3（E4）、primary ≤1（E2 Ant）',
    '寬只准 300/500/800', '轉場 ≤240ms 0% 過衝（E1）',
    'close 觸控 ≥44px', '左線強調禁用（E1）', 'registry 外彈窗擋'],
  evidence: '參數 23 條非 E4 18/23＝78.3%；E4：動作容量/字數高度/Esc與focus行為/手機型態/reduced-motion',
  cli: { inspect: 'registry node modal', list: 'registry nodes' },
};
export const MODAL_SUBNODES = [
  { id: 'modal.backdrop', kind: 'node', category: '白模型節點', label: '彈窗・遮罩槽',
    parent: 'modal', slot: 'backdrop', capacity: '全屏 1 層，黑 opacity .3（E3 custom）',
    hint: 'z 1040；點擊關閉屬 runtime 行為（E4 未驗）。', states: ['hidden', 'shown'],
    gates: ['opacity ≤.5'], cli: { inspect: 'registry node modal.backdrop' } },
  { id: 'modal.dialog', kind: 'node', category: '白模型節點', label: '彈窗・定位殼槽',
    parent: 'modal', slot: 'dialog', capacity: '寬 300/500/800px、外距手機 8/桌機上下 28px（E3）',
    hint: 'pointer-events none、content 才接點擊（E3）；centered flex 置中。',
    states: ['closed', 'open'], gates: ['寬只准三檔'],
    cli: { inspect: 'registry node modal.dialog' } },
  { id: 'modal.header', kind: 'node', category: '白模型節點', label: '彈窗・標題槽',
    parent: 'modal', slot: 'header', capacity: 'title 1 行＋close 1 顆，內距 20px（E3）',
    hint: 'space-between，close 靠右 auto margin（E3）；title id 供 labelledby。',
    states: ['static'], gates: ['title 必填', 'close aria-label 必填'],
    cli: { inspect: 'registry node modal.header' } },
  { id: 'modal.body', kind: 'node', category: '白模型節點', label: '彈窗・內容槽',
    parent: 'modal', slot: 'body', capacity: '內距 24px、flex 1 1 auto 捲動（E3）；字數上限 E4',
    hint: '內容區，表單掛 form 節點、清單掛 list 節點。', states: ['static', 'scroll'],
    gates: ['字級 ≥15px 內文（E1）'], cli: { inspect: 'registry node modal.body' } },
  { id: 'modal.footer', kind: 'node', category: '白模型節點', label: '彈窗・動作槽',
    parent: 'modal', slot: 'footer', capacity: '動作 ≤3（E4）、內距 24px、間距 8px（E3）',
    hint: '右齊，動作是 button 節點實例；primary ≤1。', states: ['static', 'empty'],
    gates: ['動作 ≤3（E4）', 'primary ≤1'], cli: { inspect: 'registry node modal.footer' } },
];
export const MODAL_VARIANT_DEFS = [
  { variant: 'standard', label: '標準', slots: ['backdrop', 'dialog', 'header', 'body', 'footer'],
    note: '標本 default；modal-dialog 骨架掛此' },
  { variant: 'centered', label: '垂直置中', slots: ['backdrop', 'dialog', 'header', 'body', 'footer'],
    note: '標本 dialog-centered（E3 SCSS，範例未展示）' },
  { variant: 'fluid', label: '貼邊全寬', slots: ['backdrop', 'dialog', 'header', 'body', 'footer'],
    note: '上下貼邊零圓角（E3，docs 實例）；長內容/表單用' },
  { variant: 'danger', label: '危險確認', slots: ['backdrop', 'dialog', 'header', 'body', 'footer'],
    note: '標本 9 色整面染色只收 danger 一型（E1 強調面積）；刪除/授權確認' },
];
export const MODAL_VARIANT_NODES = MODAL_VARIANT_DEFS.map(d => ({
  id: `modal-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `彈窗・${d.label} variant`, parent: 'modal', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderModal(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node modal-variant-${d.variant}` },
}));
export const MODAL_NODES = [MODAL_NODE, ...MODAL_SUBNODES, ...MODAL_VARIANT_NODES];

/* ---------- 既有彈窗骨架改掛 modal variant（E4 判讀，骨架本體不動） ---------- */
export const MODAL_SKELETON_MAP = { 'modal-dialog': 'standard',
  // 2026-12-22 109 件未掛歸類掛載
  'highlight-share': 'standard', 'gallery-lightbox': 'standard' };

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/modal-node-render.mjs（批2）；facade 保既有 import
export * from '../render/modal-node-render.mjs';
