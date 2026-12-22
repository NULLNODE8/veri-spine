// 搜尋篩選白模型節點（2026-12-22 介面節點樹 search 批，照 button/input 同法）。
// 研究定義見 workspace/nullnode8/white-model/search/搜尋篩選白模型.md。
// 白模型層：母節點 search（容器，裝 input search variant，如 form 裝 input），
// 槽位/容量/狀態/數據欄位鎖死，registry 外搜尋由 white-model-gate 擋（data-node 檢查）。
// field 槽逐字嵌 renderInput search variant、sort 槽嵌 renderInput select variant，
// 不另寫欄位；suggest 的 combobox aria 以字串注入 field 的 <input>（renderInput 無此參數）。
// 風格層：全吃 --search-* token 並橋接 --input-* 給內嵌 input，換風格只換 token。
// 寫法統一：同一 renderSearch(data,{variant,state})、同一數據欄位、同一事件寫法，只差開關槽位。
// 證據：參數 34 條非 E4 22/34＝64.7%（E2 M3 Search/APG Combobox、E1 使用者定、
// E3 自家骨架實查）；未量測參數逐項標 E4。瀏覽器相容（無 Node API）。

/* ---------- 白模型層：節點樹（唯一真值） ---------- */
export const SEARCH_NODE = {
  id: 'search', kind: 'node', category: '白模型節點', label: '搜尋篩選（母節點）',
  hint: '搜尋容器節點：search bar（container＋leading icon＋input＋trailing）＋'
    + 'suggestions/results 清單容器（E2 M3 Search anatomy）；filter chips 收窄結果（E2 M3）；'
    + 'suggest 走 combobox＋listbox、焦點留 input、aria-activedescendant（E2 APG）；'
    + 'field/sort 嵌 input 節點（label 必填、placeholder 不代替 label，E2）；'
    + '手機輸入字級 16px、觸控 ≥44px、手機 1 欄、左線強調禁用（E1 使用者定）。',
  upstream: 'data{id,label,placeholder,value,submitLabel,suggestions[{id,label,meta}],'
    + 'activeSuggestion,hotTerms,filterGroups[{id,label,options[{id,label,count}],selected}],'
    + 'sortOptions[{id,label}],sortSelected,resultCount,totalCount} ＋ context{variant,state}',
  version: '1.0.0', deprecated: false,
  dependencies: ['input'], source: { kind: 'self-research', license: 'self', evidence: 'E2 M3 Search/APG Combobox＋E3 自家實查' },
  files: [{ path: 'search-node.mjs', type: 'registry:ui' }],
  // 型別化數據欄位（2026-12-22 對照 CEM attributes 補欄；upstream 散文保留人讀）
  dataFields: [
    { name: 'id', type: 'string', required: false, scope: 'data' }, { name: 'label', type: 'string', required: false, scope: 'data' }, { name: 'placeholder', type: 'string', required: false, scope: 'data' },
    { name: 'value', type: 'string', required: false, scope: 'data' }, { name: 'submitLabel', type: 'string', required: false, scope: 'data' }, { name: 'suggestions', type: 'array', required: false, scope: 'data' },
    { name: 'suggestions[].id', type: 'string', required: true, scope: 'data' }, { name: 'suggestions[].label', type: 'string', required: true, scope: 'data' }, { name: 'suggestions[].meta', type: 'string', required: false, scope: 'data' },
    { name: 'activeSuggestion', type: 'number', required: false, scope: 'data' }, { name: 'hotTerms', type: 'array', required: false, scope: 'data' }, { name: 'filterGroups', type: 'array', required: false, scope: 'data' },
    { name: 'filterGroups[].id', type: 'string', required: true, scope: 'data' }, { name: 'filterGroups[].label', type: 'string', required: true, scope: 'data' }, { name: 'filterGroups[].options', type: 'array', required: true, scope: 'data' },
    { name: 'filterGroups[].selected', type: 'array', required: false, scope: 'data' }, { name: 'sortOptions', type: 'array', required: false, scope: 'data' }, { name: 'sortSelected', type: 'string', required: false, scope: 'data' },
    { name: 'resultCount', type: 'number', required: false, scope: 'data' }, { name: 'totalCount', type: 'number', required: false, scope: 'data' },
    { name: 'variant', type: 'string', required: false, scope: 'context', default: 'simple' }, { name: 'state', type: 'string', required: false, scope: 'context', default: 'idle' },
  ],
  downstream: ['submit', 'query-change', 'clear-all', 'suggest-select', 'filter-change', 'sort-change'],
  variants: ['simple', 'with-filter', 'with-suggest', 'toolbar'],
  states: ['idle', 'loading', 'empty', 'no-results'],
  gates: ['label 必填（toolbar 可無 field，E4）', '輸入字級 16px（E1）', '觸控 ≥44px（E1）',
    '手機 1 欄（E1）', '左線強調禁用（E1）', '每頁 search ≤1（E3 site-search）',
    'suggest ≤8（E4）', 'filter 組 ≤4（E4）/選項 ≤8（E3）', 'sort 選項 ≤5（E3）',
    'registry 外搜尋擋'],
  evidence: '參數 34 條非 E4 22/34＝64.7%；E4：variant 四分、filter 組上限、suggest 上限、'
    + 'toolbar 排列、hotTerms 上限、loading/計數文案、骨架掛法判讀等',
  cli: { inspect: 'registry node search', list: 'registry nodes' },
};
export const SEARCH_SUBNODES = [
  { id: 'search.field', kind: 'node', category: '白模型節點', label: '搜尋・欄位槽',
    parent: 'search', slot: 'field', capacity: 'input search variant 1 件、欄高 48px（E3）、送出鈕 ≤1（E4）',
    hint: '逐字嵌 renderInput search variant（放大鏡 prefix＋清除 suffix）；'
      + 'label 必填可見、placeholder 只放範例（E2 GOV.UK，經 input 節點）。',
    states: ['idle', 'filled', 'loading'], gates: ['字級 16px（E1）', '觸控 ≥44px（E1）'],
    cli: { inspect: 'registry node search.field' } },
  { id: 'search.clear', kind: 'node', category: '白模型節點', label: '搜尋・清除槽',
    parent: 'search', slot: 'clear', capacity: '清除全部 1 件（查詢＋已套用篩選）',
    hint: '與 field 內 input suffix 清除分工：suffix 只清查詢字串，本槽清查詢＋全部篩選（E4 分工）；'
      + '只在有值或有已套用篩選時出現（E2 Ant allowClear 精神）。',
    states: ['shown', 'hidden'], gates: ['無值且無篩選不顯示', '觸控 ≥44px（E1）'],
    cli: { inspect: 'registry node search.clear' } },
  { id: 'search.suggest', kind: 'node', category: '白模型節點', label: '搜尋・建議槽',
    parent: 'search', slot: 'suggest', capacity: '建議 ≤8 件（E4；自家預設 5 件 E3）、meta ≤1 行',
    hint: 'combobox＋listbox/option、aria-expanded/controls/autocomplete=list、'
      + '焦點留 input 以 aria-activedescendant 指目前項（E2 APG）；分類 meta 照 M3 category labels（E2）。',
    states: ['closed', 'open', 'active'], gates: ['≤8 件（E4）', 'option 觸控 ≥44px（E1）'],
    cli: { inspect: 'registry node search.suggest' } },
  { id: 'search.filter', kind: 'node', category: '白模型節點', label: '搜尋・篩選槽',
    parent: 'search', slot: 'filter', capacity: '篩選組 ≤4（E4）、每組選項 ≤8（E3 dietary maxTags 8）',
    hint: 'filter chips 收窄結果（E2 M3）；chip 為 toggle、aria-pressed 且 label 不變（E2 APG）；'
      + '已選雙編碼底色＋✓（E4）；手機 1 欄組堆疊（E1）。',
    states: ['none-applied', 'applied'], gates: ['組 ≤4（E4）', '選項 ≤8（E3）', 'chip 觸控 ≥44px（E1）'],
    cli: { inspect: 'registry node search.filter' } },
  { id: 'search.sort', kind: 'node', category: '白模型節點', label: '搜尋・排序槽',
    parent: 'search', slot: 'sort', capacity: '排序選項 ≤5（E3 sort-bar gate）、原生 select 1 件',
    hint: '嵌 renderInput select variant（原生語意 E2 APG）；選項照自家 sort-bar 預設 4 件（E3）。',
    states: ['default', 'changed'], gates: ['選項 ≤5（E3）', '字級 16px（E1）'],
    cli: { inspect: 'registry node search.sort' } },
  { id: 'search.result-count', kind: 'node', category: '白模型節點', label: '搜尋・結果數槽',
    parent: 'search', slot: 'result-count', capacity: '結果數 1 件、13px、aria-live',
    hint: 'role=status 播報結果數變化（E2 APG live region）；格式「共 N 件／N／total 件」（E4）。',
    states: ['count', 'zero'], gates: ['count ≥0（E3 sort-bar）'],
    cli: { inspect: 'registry node search.result-count' } },
  { id: 'search.state', kind: 'node', category: '白模型節點', label: '搜尋・狀態槽',
    parent: 'search', slot: 'state', capacity: '空/載入/無結果各 1 態、互斥',
    hint: 'empty＝未搜尋（熱門關鍵字 ≤6，E4）；loading＝aria-busy＋文字狀態；'
      + 'no-results＝明說無結果並提供清除篩選（E3 dietary-filter note）。',
    states: ['empty', 'loading', 'no-results'], gates: ['三態互斥', '無結果必給下一步'],
    cli: { inspect: 'registry node search.state' } },
];
export const SEARCH_VARIANT_DEFS = [
  { variant: 'simple', label: '單純搜尋', slots: ['field', 'clear', 'result-count', 'state'],
    note: '只有查詢欄；site-search 掛此' },
  { variant: 'with-filter', label: '搜尋＋篩選', slots: ['field', 'clear', 'filter', 'sort', 'result-count', 'state'],
    note: '查詢＋filter chips＋排序；filter-sidebar/price-range-filter/dietary-filter 掛此' },
  { variant: 'with-suggest', label: '搜尋＋建議', slots: ['field', 'clear', 'suggest', 'result-count', 'state'],
    note: 'combobox 建議下拉；search-suggest 掛此' },
  { variant: 'toolbar', label: '工具列', slots: ['field', 'clear', 'filter', 'sort', 'result-count', 'state'],
    note: '清單上方一列：查詢/篩選/排序/結果數，field 可省；sort-bar 掛此（E4 排列）' },
];
export const SEARCH_VARIANT_NODES = SEARCH_VARIANT_DEFS.map(d => ({
  id: `search-variant-${d.variant}`, kind: 'node', category: '白模型節點',
  label: `搜尋・${d.label} variant`, parent: 'search', variant: d.variant,
  slots: d.slots, hint: d.note,
  gates: ['寫法統一：renderSearch(data,{variant}) 不變', '只差開關槽位'],
  cli: { inspect: `registry node search-variant-${d.variant}` },
}));
export const SEARCH_NODES = [SEARCH_NODE, ...SEARCH_SUBNODES, ...SEARCH_VARIANT_NODES];

/* ---------- 既有搜尋篩選骨架改掛 search variant（單一真值對照表，E4 判讀） ----------
   骨架本體 render 不動（寫法不變），registry 讀此表標 parentSearchNode/searchVariant。
   盤點口徑：registry 179 骨架中 id/label 含 search/filter/搜尋/篩選 實查 5 件，
   加 sort/排序 實查 sort-bar 1 件，共 6 件全掛；invoice-lookup（查詢）為表單查詢
   非清單搜尋篩選、menu-category-nav 為導覽錨點，不掛。filter-sidebar 內含排序與
   結果（states sorted/empty）主體仍是篩選，掛 with-filter。 */
export const SEARCH_SKELETON_MAP = {
  'site-search': 'simple', 'search-suggest': 'with-suggest',
  'filter-sidebar': 'with-filter', 'price-range-filter': 'with-filter',
  'dietary-filter': 'with-filter', 'sort-bar': 'toolbar',
  // 2026-12-22 109 件未掛歸類掛載
  'chart-legend-toggle': 'toolbar',
};

/* ---------- 風格層：token（換風格只換這裡） ---------- */
// render/css/token themes 已移 ../render/search-node-render.mjs（批2）；facade 保既有 import
export * from '../render/search-node-render.mjs';
