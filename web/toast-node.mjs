// toast 通知白模型節點（2026-12-22 照 button/card/list 同法）。
// 研究定義見 workspace/nullnode8/white-model/toast/toast白模型.md。
// 白模型層：母節點 toast＋6 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外 toast 由 white-model-gate 擋（data-node 引用檢查）。
// 風格層：全吃 --toast-* token，換風格只換 token 不動節點樹。
// 寫法統一：同一 renderToast(data,{variant,state})、同一數據欄位、
// 事件 data-event="action/dismiss"，只差開關槽位（icon/action/close/progress）。
// 證據：參數 32 條非 E4 22/32＝68.8%（E2 M3 Snackbar/ARIA/Ant Message、
// E1 使用者定、E3 自家 toast-stack/token-params 實查）；未量測逐項標 E4。
// 行為邊界：計時器/佇列/hover 暫停屬 runtime，本節點只定結構、時長數據與
// 事件標記（data-duration-sec），不宣稱已接 runtime。瀏覽器相容（無 Node API）。

/* variant 預設：時長秒（0＝不自動消失）、role、icon 字形、sr 前綴。
   success 3.5s/undo 7s/error 不自動消失＝E3 自家實查；
   info 3.5s/warning 7s＝E4 外推；error=alert、其餘 status＝E2 ARIA
   （warning 走 status 為 E4 路由判讀）。 */
export const TOAST_VARIANT_DEFAULTS = {
  success: { durationSec: 3.5, role: 'status', icon: '✓', srLabel: '成功' },
  error: { durationSec: 0, role: 'alert', icon: '✗', srLabel: '錯誤' },
  warning: { durationSec: 7, role: 'status', icon: '!', srLabel: '警告' },
  info: { durationSec: 3.5, role: 'status', icon: 'i', srLabel: '提示' },
  undo: { durationSec: 7, role: 'status', icon: '↩', srLabel: '已執行，可復原' },
};

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const TOAST_NODE = {
  id: 'toast', kind: 'node', category: '白模型節點', label: 'toast 通知（母節點）',
  hint: 'icon＋message＋optional 單一 action＋close＋progress（E2 M3 anatomy/單 action）；'
    + 'success/error/warning/info 四型（E2 Ant Message）＋undo（E2 M3 復原動作）；'
    + '寬 370、進場 220ms 位移 10、成功停 3.5s、undo 停 7s、同時 ≤3 張（E3 自家實查）；'
    + 'error 不自動消失（E3 rule-notify-budget）、role=alert assertive，其餘 role=status polite（E2 ARIA）；'
    + '顏色永遠不是唯一編碼（E3）；零無限循環、破壞性不慶祝、左線禁用（E1）。',
  upstream: 'data{id,title,message,icon,actionLabel,actionId,closable,durationSec,progress} ＋ context{variant,state}',
  version: '1.0.0', deprecated: false,
  dependencies: ['button'], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3/ARIA/Ant＋E3 自家實查' },
  files: [{ path: 'toast-node.mjs', type: 'registry:ui' }],
  dataFields: [
    { name: 'id', type: 'string', required: false, scope: 'data' }, { name: 'title', type: 'string', required: false, scope: 'data' }, { name: 'message', type: 'string', required: true, scope: 'data' },
    { name: 'icon', type: 'string', required: false, scope: 'data' }, { name: 'actionLabel', type: 'string', required: false, scope: 'data' }, { name: 'actionId', type: 'string', required: false, scope: 'data' },
    { name: 'closable', type: 'boolean', required: false, scope: 'data', default: true }, { name: 'durationSec', type: 'number', required: false, scope: 'data' },
    { name: 'progress', type: 'boolean', required: false, scope: 'data', default: true }, { name: 'variant', type: 'string', required: false, scope: 'context', default: 'info' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'visible' },
  ],
  downstream: ['action', 'dismiss'],
  variants: ['success', 'error', 'warning', 'info', 'undo'],
  states: ['enter', 'visible', 'exit'],
  gates: ['message 必填', 'action ≤1（E2 M3）', 'error 不自動消失（E3）',
    '同時 ≤3 張（E3）', 'role=status/alert 分流（E2 ARIA）',
    'icon＋文字雙編碼、顏色非唯一編碼（E3）', '進場 220ms 0% 過衝（E3）',
    '零無限循環（E1）', '破壞性不慶祝（E1）', '左線強調禁用（E1）',
    'close/action 觸控 ≥44px', 'registry 外 toast 擋'],
  evidence: '參數 32 條非 E4 22/32＝68.8%；E4：info/warning 時長/exit 160ms/progress 形/icon 字形尺寸/內距間距/圓角/undo 升 variant/warning 路由與 sr 前綴/骨架掛法',
  cli: { inspect: 'registry node toast', list: 'registry nodes' },
};
export const TOAST_SUBNODES = [
  { id: 'toast.icon', kind: 'node', category: '白模型節點', label: 'toast・圖示槽',
    parent: 'toast', slot: 'icon', capacity: 'icon 1 件 20px 圓底（E4 尺寸；雙編碼 E3）',
    hint: 'variant 預設字形 ✓/✗/!/i/↩ 可由 data.icon 覆寫；aria-hidden，語意由 sr 前綴＋message 承擔。',
    states: ['shown', 'empty'], gates: ['顏色非唯一編碼（E3）'],
    cli: { inspect: 'registry node toast.icon' } },
  { id: 'toast.message', kind: 'node', category: '白模型節點', label: 'toast・訊息槽',
    parent: 'toast', slot: 'message', capacity: 'title ≤1 行＋message 1–2 行（E2 M3 標籤行數）',
    hint: 'message 必填；字級 title/message 16px、輔助 13px 階梯（E3）。',
    states: ['static'], gates: ['message 必填', '字級 13/16 階梯'],
    cli: { inspect: 'registry node toast.message' } },
  { id: 'toast.action', kind: 'node', category: '白模型節點', label: 'toast・動作槽',
    parent: 'toast', slot: 'action', capacity: '文字按鈕 ≤1（E2 M3 單 action）',
    hint: 'undo variant 預設「復原」；data-event="action"＋data-action=actionId；觸控高 44px。',
    states: ['shown', 'empty'], gates: ['≤1 件（E2 M3）', '觸控 ≥44px'],
    cli: { inspect: 'registry node toast.action' } },
  { id: 'toast.close', kind: 'node', category: '白模型節點', label: 'toast・關閉槽',
    parent: 'toast', slot: 'close', capacity: '× 按鈕 1 顆 44×44（E3 既有骨架 aria-label 關閉提示）',
    hint: 'closable=false 可關閉此槽；error 不自動消失時 close 為主要出口，不建議關。',
    states: ['shown', 'hidden'], gates: ['aria-label 必填', '觸控 ≥44px'],
    cli: { inspect: 'registry node toast.close' } },
  { id: 'toast.progress', kind: 'node', category: '白模型節點', label: 'toast・倒數槽',
    parent: 'toast', slot: 'progress', capacity: '底緣倒數條 1 條高 3px（E4 形），時長＝durationSec 線性一次',
    hint: '只播一次不循環（E1）；hover/focus-within 暫停（E2 Ant pauseOnHover＋E4 focus 延伸）；'
      + 'durationSec=0（error）不渲染；reduced-motion 不播。',
    states: ['counting', 'paused', 'absent'], gates: ['零無限循環（E1）'],
    cli: { inspect: 'registry node toast.progress' } },
  { id: 'toast.stack', kind: 'node', category: '白模型節點', label: 'toast・堆疊槽',
    parent: 'toast', slot: 'stack', capacity: '同時 ≤3 張、寬 min(370px,100%)、間距 8px（E3 上限/寬、E4 間距）',
    hint: 'renderToastStack 容器；定位（fixed 角落）由宿主決定，本節點只定堆疊容量；'
      + 'M3 一次一張與自家 ≤3 衝突，照自家 E3（衝突已揭露）。',
    states: ['empty', 'shown', 'full'], gates: ['同時 ≤3 張（E3）'],
    cli: { inspect: 'registry node toast.stack' } },
];
export const TOAST_VARIANT_DEFS = [
  { variant: 'success', label: '成功', slots: ['icon', 'message', 'close', 'progress', 'stack'],
    note: 'Ant success；停 3.5s 自動消失（E3），role=status' },
  { variant: 'error', label: '錯誤', slots: ['icon', 'message', 'action', 'close', 'stack'],
    note: 'Ant error；不自動消失（E3）、無倒數條、role=alert；action 放重試' },
  { variant: 'warning', label: '警告', slots: ['icon', 'message', 'action', 'close', 'progress', 'stack'],
    note: 'Ant warning；停 7s（E4），role=status（E4 路由）' },
  { variant: 'info', label: '提示', slots: ['icon', 'message', 'close', 'progress', 'stack'],
    note: 'Ant info；停 3.5s（E4 外推），role=status' },
  { variant: 'undo', label: '復原', slots: ['icon', 'message', 'action', 'close', 'progress', 'stack'],
    note: 'M3 單 action 復原升 variant（E4 五分）；停 7s（E3），破壞性操作不慶祝（E1）' },
];
export const TOAST_VARIANT_NODES = TOAST_VARIANT_DEFS.map(d => ({
  id: `toast-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `toast・${d.label} variant`, parent: 'toast', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderToast(data,{variant}) 不變', '只差開關槽位與時長/role 預設'],
  cli: { inspect: `registry node toast-variant-${d.variant}` },
}));
export const TOAST_NODES = [TOAST_NODE, ...TOAST_SUBNODES, ...TOAST_VARIANT_NODES];

/* ---------- 既有通知骨架改掛 toast variant（單一真值對照表，E4 判讀） ----------
   實查（id/label 含 toast/notification/通知/公告）：toast-stack 改掛；
   notification-center（通知清單面板）、notice-bar（常駐 banner）、
   marquee-notice（公告跑馬）型態不同不掛，理由見 toast白模型.md。
   toast-stack items 混 success/undo/info，variant 記預設 kind success。
   骨架本體 render 不動，registry 讀此表標 parentToastNode/toastVariant。 */
export const TOAST_SKELETON_MAP = { 'toast-stack': 'success' };

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/toast-node-render.mjs（批2）；facade 保既有 import
export * from '../render/toast-node-render.mjs';
