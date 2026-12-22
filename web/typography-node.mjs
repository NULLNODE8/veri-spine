// 字體排版白模型節點（2026-12-22 介面節點樹，照 button/card/list 同法）。
// 研究定義見 workspace/nullnode8/white-model/typography/字體排版白模型.md。
// 白模型層：母節點 typography＋7 子槽位節點，槽位/容量/狀態/數據欄位鎖死，
// registry 外字體排版由 white-model-gate 擋（data-node 引用＋字級階梯檢查）。
// 風格層：全吃 --type-* token，換風格只換 token 不動節點樹。
// 寫法統一：同一 renderTypography(data,{variant,level,tone})、同一數據欄位，
// 只差 variant 開關槽位。card/list 標題/內文/輔助字掛本節點 token＋data-node。
// 字級階梯自家實查：gate FONT_LADDER 13/16/20、首屏零 <13px、內文 15 起（E1）、
// 正文 ≤3 階（E1）；display 大字走 token var（Hero 不計入正文階梯，E1）。
// 證據：參數 33 條非 E4 23/33＝69.7%（E2 M3、E1 使用者定、E3 自家實查）；
// 未量測參數逐項標 E4。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const TYPOGRAPHY_NODE = {
  id: 'typography', kind: 'node', category: '白模型節點', label: '字體排版（母節點）',
  hint: '角色五分 display/headline/title/body/label（E2 M3），自家再分 caption/meta/numeric（E4）；'
    + 'brand 字體供 display/headline、plain 供 title/body/label（E2 M3），自家 FONT_PAIRS 4 組系統字體零外部載入（E3）；'
    + '字級階梯 13/16/20（E3 gate FONT_LADDER），首屏零 <13px、內文 15 起、正文 ≤3 階（E1）；'
    + 'card/list 標題 16／內文輔助 13 掛本節點（E3 實查）；引用/note 左線禁用（E1）。',
  upstream: 'data{text,value,unit,href,datetime} ＋ context{variant,level,tone,lines,align}',
  version: '1.0.0', deprecated: false,
  dependencies: [], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3＋E1 紅線＋E3 自家實查' },
  files: [{ path: 'typography-node.mjs', type: 'registry:ui' }],
  dataFields: [
    { name: 'text', type: 'string', required: false, scope: 'data' }, { name: 'value', type: 'number', required: false, scope: 'data' }, { name: 'unit', type: 'string', required: false, scope: 'data' },
    { name: 'href', type: 'string', required: false, scope: 'data' }, { name: 'datetime', type: 'string', required: false, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'body' }, { name: 'level', type: 'number', required: false, scope: 'context' },
    { name: 'tone', type: 'string', required: false, scope: 'context', default: 'ink' }, { name: 'lines', type: 'number', required: false, scope: 'context' },
    { name: 'align', type: 'string', required: false, scope: 'context' },
  ],
  downstream: [],
  variants: ['display', 'heading', 'title', 'body', 'caption', 'meta', 'label', 'numeric'],
  states: ['static', 'truncated', 'linked'],
  gates: ['字級階梯 13/16/20（display 走 token，E3/E1）', '首屏零 <13px（E1）',
    '內文 ≥15px（E1）', '正文 ≤3 階（E1）', 'text 必填（numeric 改 value）',
    '標題語意 h1–h6 不跳級（E3 qa）', '左線強調禁用（E1）', 'registry 外字體排版擋'],
  evidence: '參數 33 條非 E4 23/33＝69.7%；E4：display尺寸/heading壓縮/caption-meta分工/label字距/variant八分/截斷行數/骨架掛法/numeric單位/tone三分/display行高',
  cli: { inspect: 'registry node typography', list: 'registry nodes' },
};
export const TYPOGRAPHY_SUBNODES = [
  { id: 'typography.display', kind: 'node', category: '白模型節點', label: '字體排版・展示槽',
    parent: 'typography', slot: 'display', capacity: 'token 字級（44/36px，E4）、≤2 行',
    hint: 'Hero 大標/品牌字標，不計入正文 ≤3 階（E1）；brand 字體（E2 M3）。',
    states: ['static'], gates: ['一屏 ≤1 處峰值（E4）'],
    cli: { inspect: 'registry node typography.display' } },
  { id: 'typography.heading', kind: 'node', category: '白模型節點', label: '字體排版・標題槽',
    parent: 'typography', slot: 'heading', capacity: '20px 階梯頂、≤2 行（E4）',
    hint: '區段標題 h2/h3，語意不跳級（E3 qa）；行高 1.375、字距 0.1em（E3 token）。',
    states: ['static', 'truncated'], gates: ['字級 20px 階梯'],
    cli: { inspect: 'registry node typography.heading' } },
  { id: 'typography.title', kind: 'node', category: '白模型節點', label: '字體排版・卡片標題槽',
    parent: 'typography', slot: 'title', capacity: '16px、≤2 行截斷',
    hint: 'card/list 標題掛此槽（E3 實查 16px）；M3 title medium 16/500（E2）。',
    states: ['static', 'truncated'], gates: ['字級 16px 階梯'],
    cli: { inspect: 'registry node typography.title' } },
  { id: 'typography.body', kind: 'node', category: '白模型節點', label: '字體排版・內文槽',
    parent: 'typography', slot: 'body', capacity: '16px、行長約 40 字（E3 token）',
    hint: '內文 15 起（E1），自家 textSize 16（E3）；行高 1.8、字距 0.03em（E3 token）；'
      + 'line-break:strict 標點不落行首（E3）。',
    states: ['static'], gates: ['字級 ≥15px（E1）'],
    cli: { inspect: 'registry node typography.body' } },
  { id: 'typography.caption', kind: 'node', category: '白模型節點', label: '字體排版・輔助字槽',
    parent: 'typography', slot: 'caption', capacity: '13px、≤2 行截斷',
    hint: 'card/list 內文輔助字掛此槽（E3 實查 13px muted）；與 meta 同級只差用途（E4）。',
    states: ['static', 'truncated'], gates: ['字級 13px 地板（E1）'],
    cli: { inspect: 'registry node typography.caption' } },
  { id: 'typography.meta', kind: 'node', category: '白模型節點', label: '字體排版・後設資料槽',
    parent: 'typography', slot: 'meta', capacity: '13px 1 行',
    hint: '日期/分類/出處；card/list meta 掛此槽（E3 實查 13px）；datetime 走 <time>。',
    states: ['static'], gates: ['字級 13px 地板（E1）'],
    cli: { inspect: 'registry node typography.meta' } },
  { id: 'typography.label', kind: 'node', category: '白模型節點', label: '字體排版・標籤槽',
    parent: 'typography', slot: 'label', capacity: '13px 1 行',
    hint: '欄位/區段標籤，labelSize 13 token（E3）；手機輸入字 ≥16 防 iOS 放大（E1，輸入框本體歸 input）。',
    states: ['static'], gates: ['字級 13px（E3 token）'],
    cli: { inspect: 'registry node typography.label' } },
];
export const TYPOGRAPHY_VARIANT_DEFS = [
  { variant: 'display', label: '展示', slots: ['display'],
    note: 'M3 display；hero-giant-type/type-specimen 掛此，token 字級' },
  { variant: 'heading', label: '標題', slots: ['heading'],
    note: 'M3 headline 壓縮至階梯頂 20px（E4）；editorial-split 掛此' },
  { variant: 'title', label: '卡片標題', slots: ['title'],
    note: 'M3 title medium 16/500；card/list 標題掛此' },
  { variant: 'body', label: '內文', slots: ['body'],
    note: 'M3 body large 16；article-body/quote-wall/font-size-switcher 掛此' },
  { variant: 'caption', label: '輔助字', slots: ['caption'],
    note: 'card/list 內文輔助；note-block/methodology-note 掛此' },
  { variant: 'meta', label: '後設資料', slots: ['meta'],
    note: '日期/分類/出處 13px；card/list meta 掛此' },
  { variant: 'label', label: '標籤', slots: ['label'],
    note: 'M3 label；欄位/區段標籤 13px 字重區分' },
  { variant: 'numeric', label: '數字', slots: ['title', 'caption'],
    note: '價格/計數/倒數 tabular-nums 等寬（E3）；countdown-banner 掛此' },
];
export const TYPOGRAPHY_VARIANT_NODES = TYPOGRAPHY_VARIANT_DEFS.map(d => ({
  id: `typography-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `字體排版・${d.label} variant`, parent: 'typography', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderTypography(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node typography-variant-${d.variant}` },
}));
export const TYPOGRAPHY_NODES = [TYPOGRAPHY_NODE, ...TYPOGRAPHY_SUBNODES, ...TYPOGRAPHY_VARIANT_NODES];

/* ---------- 既有字體排版骨架改掛 typography variant（單一真值對照表，E4 判讀） ----------
   骨架本體 render 不動（寫法不變），registry 讀此表標 parentTypographyNode/typographyVariant。
   盤點口徑：registry 179 骨架中 id/label 含巨字/字體/字級/編輯/內文/引言/註記/倒數 實查 9 件。 */
export const TYPOGRAPHY_SKELETON_MAP = {
  'hero-giant-type': 'display', 'type-specimen': 'display',
  'editorial-split': 'heading',
  'article-body': 'body', 'quote-wall': 'body', 'font-size-switcher': 'body',
  'note-block': 'caption', 'methodology-note': 'caption',
  'countdown-banner': 'numeric',
  // 2026-12-22 109 件未掛歸類掛載
  'wabisabi-blank': 'caption',
  'vertical-signage': 'display',
  'stock-badge': 'label',
  'data-anchor': 'numeric',
};

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/typography-node-render.mjs（批2）；facade 保既有 import
export * from '../render/typography-node-render.mjs';
