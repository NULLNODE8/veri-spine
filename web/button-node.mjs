// 按鈕白模型節點（2026-12-22 介面節點樹第三件，照 card/list 同法）。
// 研究定義見 workspace/nullnode8/white-model/button/按鈕白模型.md。
// 白模型層：母節點 button＋5 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外按鈕由 white-model-gate 擋（data-node 引用檢查）。
// 風格層：全吃 --btn-* token，換風格只換 token 不動節點樹。
// 寫法統一：同一 renderButton(data,{variant,state})、同一數據欄位、同一事件
// data-event="activate"，只差開關槽位（leading/label/trailing/badge）。
// 證據：參數 31 條非 E4 21/31＝67.7%（E2 M3/APG/Ant、E1 使用者定、E3 自家實查）；
// 未量測參數逐項標 E4。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const BUTTON_NODE = {
  id: 'button', kind: 'node', category: '白模型節點', label: '按鈕（母節點）',
  hint: 'container＋label＋optional leading icon（E2 M3 anatomy）；'
    + '強調序 filled>tonal>elevated>outlined>text（E2 M3），一區 primary ≤1（E2 Ant）；'
    + '原生 <button>、Space/Enter 啟動（E2 APG）；toggle 用 aria-pressed 且 label 不變（E2 APG）；'
    + '觸控高 44px（E3 自家實查 min-height:44px ×10、任務門檻 ≥40px）；左線強調禁用（E1）。',
  upstream: 'data{id,label,icon,trailingIcon,badge,href,ariaLabel} ＋ context{variant,state,selected,block}',
  version: '1.0.0', deprecated: false,
  dependencies: [], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3/APG/Ant＋E3 自家實查' },
  files: [{ path: 'button-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'id', type: 'string', required: false, scope: 'data' }, { name: 'label', type: 'string', required: false, scope: 'data' }, { name: 'icon', type: 'string', required: false, scope: 'data' },
    { name: 'trailingIcon', type: 'string', required: false, scope: 'data' }, { name: 'badge', type: 'number', required: false, scope: 'data' }, { name: 'href', type: 'string', required: false, scope: 'data' },
    { name: 'ariaLabel', type: 'string', required: false, scope: 'data' }, { name: 'variant', type: 'string', required: false, scope: 'context', default: 'primary' }, { name: 'state', type: 'string', required: false, scope: 'context', default: 'default' },
    { name: 'selected', type: 'boolean', required: false, scope: 'context', default: false }, { name: 'block', type: 'boolean', required: false, scope: 'context', default: false },
  ],
  downstream: ['activate'],
  variants: ['primary', 'secondary', 'ghost', 'danger', 'icon-only', 'fab'],
  states: ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading', 'selected'],
  gates: ['label 必填（icon-only/fab 改 ariaLabel 必填，E2 APG）', 'label ≤12 字（E4）',
    '一區 primary ≤1（E2 Ant）', '觸控高 ≥44px', '字級 16px 階梯（E3）',
    'loading 防重複送出（E2 Ant）', '左線強調禁用（E1）', 'registry 外按鈕擋'],
  evidence: '參數 31 條非 E4 21/31＝67.7%；E4：label字數/badge上限/variant六分/fab尺寸/focus環/pressed縮放/selected雙編碼/spinner/骨架掛法等',
  cli: { inspect: 'registry node button', list: 'registry nodes' },
};
export const BUTTON_SUBNODES = [
  { id: 'button.leading', kind: 'node', category: '白模型節點', label: '按鈕・前導槽',
    parent: 'button', slot: 'leading', capacity: 'icon 1 件 20px（E2 M3 S），loading 時換 spinner',
    hint: 'leading icon optional（E2 M3）；icon 位置 start/end（E2 Ant iconPlacement）。',
    states: ['icon', 'spinner', 'empty'], gates: ['icon aria-hidden、名稱由 label/ariaLabel 承擔（E2 APG）'],
    cli: { inspect: 'registry node button.leading' } },
  { id: 'button.label', kind: 'node', category: '白模型節點', label: '按鈕・標籤槽',
    parent: 'button', slot: 'label', capacity: '≤12 字 1 行截斷（E4；M3 1–3 words E2）',
    hint: '動作動詞開頭、toggle 時 label 不變只換 aria-pressed（E2 APG）。',
    states: ['static'], gates: ['必填（icon-only 除外）', '字級 16px'],
    cli: { inspect: 'registry node button.label' } },
  { id: 'button.trailing', kind: 'node', category: '白模型節點', label: '按鈕・尾隨槽',
    parent: 'button', slot: 'trailing', capacity: 'icon 1 件（E4；chevron/arrow 表去向）',
    hint: 'trailing icon 表展開/外連去向，不放第二動作。',
    states: ['icon', 'empty'], gates: ['≤1 件（E4）'],
    cli: { inspect: 'registry node button.trailing' } },
  { id: 'button.badge', kind: 'node', category: '白模型節點', label: '按鈕・徽章槽',
    parent: 'button', slot: 'badge', capacity: '計數 ≤99、>99 顯示 99+（E4）',
    hint: '未讀/購物車計數；與 label 同列不另開動作。',
    states: ['count', 'dot', 'empty'], gates: ['≤2 位數（E4）', '字級 13px 地板'],
    cli: { inspect: 'registry node button.badge' } },
  { id: 'button.state', kind: 'node', category: '白模型節點', label: '按鈕・狀態槽',
    parent: 'button', slot: 'state', capacity: 'hover/focus/pressed/disabled/loading/selected',
    hint: 'state layer hover 8%、focus/pressed 10%（E2 M3）；disabled 容器 12%/標籤 38%（E2 M3）；'
      + 'loading aria-busy＋防重複送出（E2 Ant）。',
    states: BUTTON_NODE.states, gates: ['focus-visible 環可見', 'disabled 不可啟動'],
    cli: { inspect: 'registry node button.state' } },
];
export const BUTTON_VARIANT_DEFS = [
  { variant: 'primary', label: '主要', slots: ['leading', 'label', 'trailing', 'badge', 'state'],
    note: 'M3 filled／Ant primary；一區 ≤1，流程主動作' },
  { variant: 'secondary', label: '次要', slots: ['leading', 'label', 'trailing', 'badge', 'state'],
    note: 'M3 outlined（tonal/elevated 併入，E4 六分）；Ant default' },
  { variant: 'ghost', label: '幽靈', slots: ['leading', 'label', 'trailing', 'state'],
    note: 'M3 text／Ant text+ghost；最低強調、取消/次要動作' },
  { variant: 'danger', label: '危險', slots: ['leading', 'label', 'state'],
    note: 'Ant danger 屬性升 variant（E4）；刪除/授權等風險動作' },
  { variant: 'icon-only', label: '純圖示', slots: ['leading', 'badge', 'state'],
    note: 'M3 icon button；ariaLabel 必填（E2 APG），44×44' },
  { variant: 'fab', label: '浮動', slots: ['leading', 'label', 'state'],
    note: 'M3 FAB；畫面單一主建立動作，定位由容器決定' },
];
export const BUTTON_VARIANT_NODES = BUTTON_VARIANT_DEFS.map(d => ({
  id: `button-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `按鈕・${d.label} variant`, parent: 'button', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderButton(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node button-variant-${d.variant}` },
}));
export const BUTTON_NODES = [BUTTON_NODE, ...BUTTON_SUBNODES, ...BUTTON_VARIANT_NODES];

/* ---------- 既有按鈕骨架改掛 button variant（單一真值對照表，E4 判讀） ----------
   骨架本體 render 不動（寫法不變），registry 讀此表標 parentButtonNode/buttonVariant。
   盤點口徑：registry 179 骨架中 id/label 含 cta/action/回到頂部 實查 6 件。 */
export const BUTTON_SKELETON_MAP = {
  'footer-cta': 'primary', 'sticky-action-bar': 'primary', 'sticky-cta-bar': 'primary',
  'bulk-action-bar': 'secondary', 'share-actions': 'ghost', 'back-to-top': 'icon-only',
  // 2026-12-22 109 件未掛歸類掛載
  'order-summary-bar': 'primary',
  'export-menu': 'ghost',
  'commerce-shipping-export': 'secondary',
  'meme-toolbar': 'icon-only',
};

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/button-node-render.mjs（批2）；facade 保既有 import
export * from '../render/button-node-render.mjs';
