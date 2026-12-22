// 輸入/表單白模型節點（2026-12-22 介面節點樹 input/form 批；研究定義見
// workspace/nullnode8/white-model/input/輸入表單白模型.md）。
// 白模型層：母節點 input（單欄位）＋母節點 form（容器，裝 input，如 list 裝 card），
// 槽位/容量/狀態/數據欄位鎖死，registry 外輸入由 white-model-gate 擋（data-node 檢查）。
// form 做第二母節點而非 input 子樹：form 有自己的槽位（header/group/fields/actions/status）、
// 狀態（submitting/success/error 彙總）與容量規則（分組/分步），上游是 fields[] 不是單欄位；
// 塞進 input 子樹會讓 input 同時是欄位又是容器，寫法不統一。兩母節點同檔、同 token 家族。
// 風格層：全吃 --input-* token，換風格只換 token 不動節點樹。
// 寫法統一：同一 renderInput(field,{variant})、同一 field 欄位、同一事件寫法，只差開關槽位；
// renderForm(form,{variant}) 內部逐欄呼叫 renderInput，不另寫欄位。
// 證據：參數 34 條非 E4 22/34＝64.7%（E2 M3/GOV.UK/Ant/APG、E1 使用者定、E3 自家骨架實查）；
// 未量測參數逐項標 E4。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：input 節點樹（唯一真值） ---------- */
export const INPUT_NODE = {
  id: 'input', kind: 'node', category: '白模型節點', label: '輸入（母節點）',
  hint: '介面輸入節點：label 必填且可見、上標籤（E2 GOV.UK；M3 浮動標籤衝突，'
    + '照自家 STYLE 表單類 24 上標籤裁決）；placeholder 只放範例格式、不得代替 label（E2 GOV.UK）；'
    + 'helper/error 同槽互斥、error 取代 supporting（E2 M3）；錯誤雙編碼文字＋符號＋aria-invalid（E2）；'
    + '手機輸入字級 ≥16px 防 iOS 縮放、觸控 ≥44px、手機 1 欄、左線強調禁用（E1 使用者定）。',
  upstream: 'field{id,name,label,type,value,placeholder,helper,error,required,prefix,suffix,'
    + 'options[{value,label}],maxLength,min,max,step,autocomplete} ＋ context{variant,state}',
  version: '1.0.0', deprecated: false,
  dependencies: [], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3/GOV.UK/Ant/APG＋E3 自家實查' },
  files: [{ path: 'input-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'id', type: 'string', required: false, scope: 'data' }, { name: 'name', type: 'string', required: false, scope: 'data' }, { name: 'label', type: 'string', required: true, scope: 'data' },
    { name: 'type', type: 'string', required: false, scope: 'data' }, { name: 'value', type: 'string', required: false, scope: 'data' }, { name: 'placeholder', type: 'string', required: false, scope: 'data' },
    { name: 'helper', type: 'string', required: false, scope: 'data' }, { name: 'error', type: 'string', required: false, scope: 'data' }, { name: 'required', type: 'boolean', required: false, scope: 'data', default: false },
    { name: 'prefix', type: 'string', required: false, scope: 'data' }, { name: 'suffix', type: 'string', required: false, scope: 'data' }, { name: 'options', type: 'array', required: false, scope: 'data' },
    { name: 'options[].value', type: 'string', required: true, scope: 'data' }, { name: 'options[].label', type: 'string', required: true, scope: 'data' }, { name: 'maxLength', type: 'number', required: false, scope: 'data' },
    { name: 'min', type: 'number', required: false, scope: 'data' }, { name: 'max', type: 'number', required: false, scope: 'data' }, { name: 'step', type: 'number', required: false, scope: 'data' },
    { name: 'autocomplete', type: 'string', required: false, scope: 'data' }, { name: 'variant', type: 'string', required: false, scope: 'context' }, { name: 'state', type: 'string', required: false, scope: 'context', default: 'default' },
  ],
  downstream: ['input', 'change', 'focus', 'blur', 'clear', 'toggle-visibility', 'step'],
  variants: ['text', 'textarea', 'select', 'checkbox', 'radio', 'switch', 'search', 'number', 'file'],
  states: ['default', 'focus', 'filled', 'disabled', 'readonly', 'error', 'success', 'loading'],
  gates: ['label 必填可見（E2）', 'placeholder 不代替 label（E2）', 'helper/error 互斥（E2）',
    '輸入字級 ≥16px（E1）', '欄高 48px／觸控 ≥44px（E3/E1）', '字級地板 13px、階梯 13/16/20（E1）',
    '手機 1 欄（E1）', '左線強調禁用（E1）', 'registry 外輸入擋'],
  evidence: '參數 34 條非 E4 22/34＝64.7%；E4：label/helper 行數、prefix/suffix 上限、'
    + 'textarea 列數、choice 選項上限、variant 切分、骨架掛載判讀等',
  cli: { inspect: 'registry node input', list: 'registry nodes' },
};
export const INPUT_SUBNODES = [
  { id: 'input.label', kind: 'node', category: '白模型節點', label: '輸入・標籤槽',
    parent: 'input', slot: 'label', capacity: '標籤 ≤1 行（E4）、必填/選填標記 ≤1',
    hint: '上標籤 13px 粗、距欄 5px（自家 STYLE 表單類 24）；每欄必有 label（E2 M3/GOV.UK）；'
      + '多數必填只標（選填）（STYLE 24，E4 簡化實作）。',
    states: ['required', 'optional'], gates: ['label 必填（E2）', '不截斷不換行擴高（E4）'],
    cli: { inspect: 'registry node input.label' } },
  { id: 'input.control', kind: 'node', category: '白模型節點', label: '輸入・控制槽',
    parent: 'input', slot: 'control', capacity: '原生 input/select/textarea 1 件、欄高 48px（E3）',
    hint: '原生元素優先（E2 APG）：checkbox/radio/switch 用原生 input＋fieldset/legend；'
      + 'switch 即時生效、checkbox 隨表單送出（E2 APG）；type 枚舉 text/email/tel/password/url。',
    states: ['default', 'focus', 'disabled', 'readonly', 'checked', 'indeterminate'],
    gates: ['字級 ≥16px（E1）', '觸控 ≥44px（E1）', '原生語意不自造 role（E2）'],
    cli: { inspect: 'registry node input.control' } },
  { id: 'input.prefix', kind: 'node', category: '白模型節點', label: '輸入・前綴槽',
    parent: 'input', slot: 'prefix', capacity: 'icon/單位/幣別 ≤1 件（E4）',
    hint: 'leading icon/prefix 在框內、值的一部分（E2 M3/Ant）；搜尋放大鏡、幣別符號。',
    states: ['icon', 'text'], gates: ['≤1 件（E4）', '裝飾性 aria-hidden'],
    cli: { inspect: 'registry node input.prefix' } },
  { id: 'input.suffix', kind: 'node', category: '白模型節點', label: '輸入・後綴槽',
    parent: 'input', slot: 'suffix', capacity: '單位/清除/顯隱/狀態 ≤2 件（E4）',
    hint: 'trailing/suffix 動作鈕須 aria-label、觸控 ≥44px（E2 M3 精神）；'
      + '清除鈕只在有值且非 disabled/readonly 時出現（E2 Ant）。',
    states: ['unit', 'clear', 'visibility', 'status'], gates: ['≤2 件（E4）', '動作鈕 aria-label'],
    cli: { inspect: 'registry node input.suffix' } },
  { id: 'input.helper', kind: 'node', category: '白模型節點', label: '輸入・輔助槽',
    parent: 'input', slot: 'helper', capacity: '輔助文字 ≤2 行（E4）、13px',
    hint: 'supporting/hint 在欄下、格式規則放這裡不放 placeholder（E2 M3/GOV.UK/Ant）；'
      + 'aria-describedby 連結。',
    states: ['static', 'success'], gates: ['與 error 互斥（E2）'],
    cli: { inspect: 'registry node input.helper' } },
  { id: 'input.error', kind: 'node', category: '白模型節點', label: '輸入・錯誤槽',
    parent: 'input', slot: 'error', capacity: '錯誤訊息 1 則、13px、貼欄下 4px（STYLE 24）',
    hint: '錯誤指路：哪裡錯＋怎麼改＋範例（STYLE 24）；✗＋文字雙編碼、aria-invalid＋describedby（E2）；'
      + '不用左線（E1，GOV.UK 左紅線照自家排除規則不採）。',
    states: ['error'], gates: ['雙編碼不只變色（E2）', '已填值保留'],
    cli: { inspect: 'registry node input.error' } },
  { id: 'input.counter', kind: 'node', category: '白模型節點', label: '輸入・計數槽',
    parent: 'input', slot: 'counter', capacity: '字數 n/max 1 件、欄下右齊',
    hint: '只有真有字數上限才開計數（E2 GOV.UK）；計數在欄下、與 hint/error 分開（E2 GOV.UK）；'
      + 'showCount（E2 Ant）。',
    states: ['under', 'over'], gates: ['無上限不顯示（E2）'],
    cli: { inspect: 'registry node input.counter' } },
];
export const INPUT_VARIANT_DEFS = [
  { variant: 'text', label: '單行文字', slots: ['label', 'control', 'prefix', 'suffix', 'helper', 'error', 'counter'],
    note: 'type 枚舉 text/email/tel/password/url；login-demo/newsletter 欄位掛此' },
  { variant: 'textarea', label: '多行文字', slots: ['label', 'control', 'helper', 'error', 'counter'],
    note: '長答用 textarea 不用單行（E2 GOV.UK）；guestbook-wall 留言欄掛此' },
  { variant: 'select', label: '下拉選單', slots: ['label', 'control', 'helper', 'error'],
    note: '選項多到 radio 放不下才用（E2 APG 約 >6）；reminder-settings 提前量掛此' },
  { variant: 'checkbox', label: '勾選（複選）', slots: ['label', 'control', 'helper', 'error'],
    note: 'fieldset/legend＋原生 checkbox、indeterminate 三態（E2 APG）；dietary-filter/filter-sidebar 掛此' },
  { variant: 'radio', label: '單選', slots: ['label', 'control', 'helper', 'error'],
    note: '同 name 一組、方向鍵移動選取（E2 APG）；price-range-filter/booking 時段掛此' },
  { variant: 'switch', label: '開關', slots: ['label', 'control', 'helper'],
    note: '即時生效才用 switch、要按儲存的是 checkbox（E2 APG）；settings-panel/reminder-settings 掛此' },
  { variant: 'search', label: '搜尋框', slots: ['label', 'control', 'prefix', 'suffix', 'helper'],
    note: 'prefix 放大鏡＋suffix 清除；site-search/search-suggest 掛此' },
  { variant: 'number', label: '數字/數量', slots: ['label', 'control', 'prefix', 'suffix', 'helper', 'error'],
    note: 'inputmode numeric＋單位 suffix＋stepper 44px；password-tool 長度/價格欄掛此' },
  { variant: 'file', label: '檔案上傳', slots: ['label', 'control', 'helper', 'error'],
    note: '2026-12-22 109 件歸類新增；file-upload 掛此，accept 副檔名清單、單檔1–50MB（E3）' },
];
export const INPUT_VARIANT_NODES = INPUT_VARIANT_DEFS.map(d => ({
  id: `input-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `輸入・${d.label} variant`, parent: 'input', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderInput(field,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node input-variant-${d.variant}` },
}));
export const INPUT_NODES = [INPUT_NODE, ...INPUT_SUBNODES, ...INPUT_VARIANT_NODES];

/* ---------- 白模型層：form 節點樹（第二母節點，容器裝 input） ---------- */
export const FORM_NODE = {
  id: 'form', kind: 'node', category: '白模型節點', label: '表單（母節點）',
  hint: '表單容器節點：逐欄嵌 input 節點（同 list 裝 card）；分組/分步照欄位數路由'
    + '（STYLE 表單類 24：≤5 一串、6–12 分組、>12 分步，E4 歸納待量測）；'
    + '送出錯誤頂部彙總＋錨點、欄下訊息仍留、已填保留（STYLE 24）；手機 1 欄（E1）。',
  upstream: 'form{title,note,fields[field],groups[{title,fields}],steps[{title,fields}],'
    + 'submitLabel,secondaryActions} ＋ context{variant,state,errors}',
  version: '1.0.0', deprecated: false,
  dependencies: ['input'], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3/GOV.UK/Ant/APG＋E3 自家實查' },
  files: [{ path: 'input-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'title', type: 'string', required: false, scope: 'data' }, { name: 'note', type: 'string', required: false, scope: 'data' }, { name: 'fields', type: 'array', required: false, scope: 'data' },
    { name: 'groups', type: 'array', required: false, scope: 'data' }, { name: 'groups[].title', type: 'string', required: false, scope: 'data' }, { name: 'groups[].fields', type: 'array', required: false, scope: 'data' },
    { name: 'steps', type: 'array', required: false, scope: 'data' }, { name: 'steps[].title', type: 'string', required: false, scope: 'data' }, { name: 'steps[].fields', type: 'array', required: false, scope: 'data' },
    { name: 'submitLabel', type: 'string', required: false, scope: 'data' }, { name: 'secondaryActions', type: 'array', required: false, scope: 'data' }, { name: 'variant', type: 'string', required: false, scope: 'context' },
    { name: 'state', type: 'string', required: false, scope: 'context', default: 'default' }, { name: 'errors', type: 'array', required: false, scope: 'context' },
  ],
  downstream: ['submit', 'cancel', 'step-change', 'retry'],
  variants: ['standard', 'grouped', 'steps', 'inline'],
  states: ['idle', 'invalid', 'submitting', 'success', 'error', 'no-endpoint'],
  gates: ['欄位逐欄走 input 節點', 'standard 欄位 ≤6（E3 form-field-set）',
    '手機 1 欄（E1）', '左線強調禁用（E1）', 'registry 外表單擋'],
  evidence: '參數併入 input 批 34 條（非 E4 22/34＝64.7%）；form 分組/分步門檻為 E4',
  cli: { inspect: 'registry node form', list: 'registry nodes' },
};
export const FORM_SUBNODES = [
  { id: 'form.header', kind: 'node', category: '白模型節點', label: '表單・標頭槽',
    parent: 'form', slot: 'header', capacity: '標題 ≤1 行＋說明 ≤2 行（E4）',
    hint: '表單標題/必填總說明/步驟進度（第 N 步共 M 步＋步名，STYLE 24）。',
    states: ['static', 'with-progress'], gates: ['進度按步數不灌水（STYLE 24）'],
    cli: { inspect: 'registry node form.header' } },
  { id: 'form.group', kind: 'node', category: '白模型節點', label: '表單・分組槽',
    parent: 'form', slot: 'group', capacity: '組名 ≤1 行、組距 24px（STYLE 24，E4）',
    hint: 'fieldset/legend 分組、組名用使用者的話；必填不藏摺疊（STYLE 24）。',
    states: ['static', 'collapsed-optional'], gates: ['一組一欄標題通膨禁用（STYLE 24）'],
    cli: { inspect: 'registry node form.group' } },
  { id: 'form.fields', kind: 'node', category: '白模型節點', label: '表單・欄位槽',
    parent: 'form', slot: 'fields', capacity: 'standard ≤6 欄（E3）、欄距 12px（STYLE 24）',
    hint: '逐欄 renderInput，不手寫欄位；手機 1 欄（E1）。',
    states: ['idle', 'invalid'], gates: ['欄位全走 input 節點', '手機 1 欄（E1）'],
    cli: { inspect: 'registry node form.fields' } },
  { id: 'form.actions', kind: 'node', category: '白模型節點', label: '表單・動作槽',
    parent: 'form', slot: 'actions', capacity: '主動作 1＋次要 ≤2（E4）、高 48px',
    hint: '主按鈕一處峰值；送出中 disabled＋文字狀態，不靠無限動畫。',
    states: ['idle', 'submitting', 'disabled'], gates: ['主動作 1 個（E4）', '觸控 ≥44px（E1）'],
    cli: { inspect: 'registry node form.actions' } },
  { id: 'form.status', kind: 'node', category: '白模型節點', label: '表單・狀態槽',
    parent: 'form', slot: 'status', capacity: '錯誤彙總/成功收據/未設 endpoint 警告各 1 態',
    hint: '錯誤彙總＋錨點（STYLE 24）；成功給證據（編號/下一步）；'
      + 'no-endpoint 明說示範不真送（E3 自家骨架 states 實查）。',
    states: ['invalid-summary', 'success', 'error', 'no-endpoint'],
    gates: ['錯誤彙總與欄下訊息並存（STYLE 24）'],
    cli: { inspect: 'registry node form.status' } },
];
export const FORM_VARIANT_DEFS = [
  { variant: 'standard', label: '標準表單', slots: ['header', 'fields', 'actions', 'status'],
    note: '≤6 欄一串（E3）；form-field-set/login-demo/guestbook-wall 掛此' },
  { variant: 'grouped', label: '分組表單', slots: ['header', 'group', 'fields', 'actions', 'status'],
    note: '6–12 欄分組（E4）；room-booking/booking-calendar 掛此' },
  { variant: 'steps', label: '分步表單', slots: ['header', 'group', 'fields', 'actions', 'status'],
    note: '>12 欄或跨情境分步、每步 ≤4 欄步數 ≤4（E4）；form-steps/booking 掛此' },
  { variant: 'inline', label: '行內表單', slots: ['fields', 'actions', 'status'],
    note: '單欄＋主動作同列、手機堆疊 1 欄（E4/E1）；newsletter/site-search 掛此' },
];
export const FORM_VARIANT_NODES = FORM_VARIANT_DEFS.map(d => ({
  id: `form-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `表單・${d.label} variant`, parent: 'form', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderForm(form,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node form-variant-${d.variant}` },
}));
export const FORM_NODES = [FORM_NODE, ...FORM_SUBNODES, ...FORM_VARIANT_NODES];

/* ---------- 既有表單骨架改掛 input/form variant（單一真值對照表，E4 判讀） ----------
   骨架本體 render 不動（寫法不變），registry 讀此表標 parentInputNode/inputVariant
   與 parentFormNode/formVariant。盤點口徑：registry 179 骨架中 id/label 含
   form/input/search/login/checkout/contact/newsletter/booking/filter/settings/
   password/upload/表單/輸入/搜尋/登入/結帳/訂閱/預約/篩選/設定/密碼/上傳/留言/報名
   實查 23 件；其中 receipt-checkout/contact-card/event-roster/checkout-steps/
   booking-summary/comment-thread 為展示/清單/指示器、file-upload 無對應 variant
   （upload 缺口排 BACKLOG），不掛；其餘 16 件中 input 掛 9、form 掛 8（newsletter 雙掛：
   欄位是 input text、容器是 form inline，合理）。 */
export const INPUT_SKELETON_MAP = {
  'site-search': 'search', 'search-suggest': 'search',
  'newsletter': 'text', 'password-tool': 'number',
  'settings-panel': 'switch', 'reminder-settings': 'switch',
  'dietary-filter': 'checkbox', 'filter-sidebar': 'checkbox',
  'price-range-filter': 'radio',
  // 2026-12-22 109 件未掛歸類掛載
  'meme-caption-editor': 'textarea',
  'file-upload': 'file',
  'pricing-toggle': 'switch',
};
export const FORM_SKELETON_MAP = {
  'form-field-set': 'standard', 'login-demo': 'standard', 'guestbook-wall': 'standard',
  'room-booking': 'grouped', 'booking-calendar': 'grouped',
  'form-steps': 'steps', 'booking': 'steps',
  'newsletter': 'inline',
  // 2026-12-22 109 件未掛歸類掛載
  'poll': 'standard',
  'invoice-lookup': 'standard',
  'commerce-last5-verify': 'standard',
  'commerce-order-lookup': 'standard',
};

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/input-node-render.mjs（批2）；facade 保既有 import
export * from '../render/input-node-render.mjs';
