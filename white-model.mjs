// VERI 白模型推導模組（2026-12-22 直接重寫，不分批）
// 把 registry/spec 已有真值推導成完整白模型合約欄位：capacity/states/
// dataFields/tokens/evidence/gates/params 每筆齊。推導來源逐欄標 evidence：
// E3＝自家定義實查/繼承母節點，E4＝工程歸納預設（排 BACKLOG 複量），不冒充量測。
import { TOKEN_DEFS } from './web/token-params.mjs';
import { NODE_STANDARD_V8 } from './web/node-standard-v8.mjs';
import { enrichCapacity } from './capacity.mjs';

export const TOKEN_KEYS = Object.keys(TOKEN_DEFS);
const TOKEN_BY_CSS = Object.fromEntries(Object.entries(TOKEN_DEFS).map(([k, v]) => [v.css, k]));
const uniq = a => [...new Set(a.filter(Boolean))];
export const parseLimits = texts => uniq((texts ?? []).flatMap(t =>
  [...String(t).matchAll(/≤\s*(\d+(?:\.\d+)?)/g)].map(m => +m[1]))).sort((a, b) => a - b);
const parseLevel = s => (String(s ?? '').match(/E([1-4])/) || [])[1] ? `E${String(s).match(/E([1-4])/)[1]}` : null;

// ── token 映射（E4 映射；鍵本身為 TOKEN_DEFS 註冊實查 E3）──
const BASE_TOKENS = ['space4', 'radiusSm', 'accentAreaMax'];
const MOTHER_TOKENS = {
  form: ['inputHeight', 'labelSize', 'formFieldGap', 'inputFontSizeMobileMin', 'focusRingWidth'],
  input: ['inputHeight', 'labelSize', 'formFieldGap', 'inputFontSizeMobileMin', 'focusRingWidth'],
  checkout: ['inputHeight', 'btnPrimaryHeight', 'stepperSize', 'focusRingWidth'],
  search: ['inputHeight', 'focusRingWidth', 'space3'],
  button: ['btnPrimaryHeight', 'focusRingWidth', 'radiusSm'],
  nav: ['topbarHeight', 'tabbarHeight', 'navSwitchDuration'],
  typography: ['cjkTitleLetterSpacing', 'cjkBodyLineHeight', 'cjkParagraphGap'],
  progress: ['progressTransition', 'durationUi'],
  feedback: ['toastEnterDuration', 'durationUi'],
  toast: ['toastEnterDuration', 'durationUi'],
  modal: ['shadowMix', 'shadowStrength', 'radiusSm', 'durationUi'],
  drawer: ['shadowMix', 'shadowStrength', 'durationUi'],
  overlay: ['shadowMix', 'shadowStrength', 'radiusSm'],
  table: ['space4', 'dividerLineOpacity', 'labelSize'],
  list: ['space4', 'dividerLineOpacity', 'radiusSm'],
  card: ['space4', 'radiusSm', 'dividerLineOpacity'],
  catalog: ['space4', 'radiusSm', 'accentAreaMax'],
  media: ['paperInk1Mix', 'accentAreaMax', 'radiusSm'],
  wall: ['paperInk1Mix', 'accentAreaMax', 'space3'],
  editor: ['space2', 'iconStroke', 'focusRingWidth'],
  picker: ['inputHeight', 'focusRingWidth', 'space3'],
  timeline: ['space4', 'dividerLineOpacity', 'labelSize'],
  voucher: ['space4', 'radiusSm', 'badgePillHeight'],
  loyalty: ['space4', 'radiusSm', 'badgePillHeight'],
  admin: ['space3', 'labelSize', 'dividerLineOpacity'],
  widget: ['space3', 'radiusSm', 'labelSize'],
  layout: ['space5', 'space4', 'accentAreaMax'],
};
export function tokensFor(d) {
  const fromParams = (d.params ?? []).map(p => TOKEN_BY_CSS[p.name]).filter(Boolean);
  let mapped = [];
  if (d.domain === 'fx') {
    mapped = d.category === '敘事揭曉'
      ? ['durationNarrative', 'durationSettle', 'accentAreaMax']
      : ['durationUi', 'accentAreaMax'];
    if (/glass|texture|vignette|photo|particle/.test(d.mother ?? '')) mapped.push('glowBlurMax', 'paperInk1Mix');
    if (/typo|type/.test(d.mother ?? '')) mapped.push('cjkTitleLetterSpacing');
  } else if (d.domain === 'scene') {
    mapped = ['paperInk1Mix', 'accentAreaMax', 'durationNarrative', 'durationSettle', 'space4'];
  } else {
    mapped = MOTHER_TOKENS[d.mother ?? String(d.id).split(/[.-]/)[0]] ?? BASE_TOKENS;
  }
  return uniq([...fromParams, ...mapped]).filter(k => TOKEN_KEYS.includes(k));
}

// ── capacity（2026-12-22 三段重寫：base 沿舊欄，capacity.mjs 補
// axis/sweet/soft/hard/escalateTo/density/stressDoc/adapt；分類預設 E4、
// gates/spec 實查 E3，三段推導與對映 E4）──
const WEB_MAX_ITEMS = { '首屏': 1, '清單交易': 24, '版面敘事': 12, '內容': 12, '表單互動': 20, '媒體': 24, '行銷': 12, '導覽': 12, '工具': 12 };
export function capacityFor(d, raw, measured = null, allDefs = null) {
  const gateLimits = parseLimits(d.gates);
  let base;
  if (d.domain === 'web') {
    const maxItems = WEB_MAX_ITEMS[d.category] ?? 12;
    base = {
      maxItems, maxSlots: d.slots?.length ?? 0,
      maxVariants: Array.isArray(d.variants) ? d.variants.length : 0,
      gateLimits, unit: 'items', evidence: gateLimits.length ? 'E3' : 'E4',
      source: gateLimits.length ? 'gates ≤ 實查＋類別預設 maxItems（E4）＋defaults 量測下限（E3）' : '類別預設上限（E4，排 BACKLOG）＋defaults 量測下限（E3）',
      measured: measured ? { ...measured, headroom: measured.defaultsMaxItems ? +(maxItems / measured.defaultsMaxItems).toFixed(2) : null } : null,
    };
  } else if (d.domain === 'fx') base = {
    maxPerBlock: (d.strength ?? 2) >= 3 ? 1 : 4, maxPerPage: 24,
    durationMs: d.durationMs ?? null, gateLimits, unit: 'instances', evidence: 'E3',
    source: 'gates 強≤1/弱≤4/每頁≤24＋durationMs 實查',
  };
  else if (d.domain === 'scene') base = {
    maxSlots: d.slots?.length ?? 0, maxVariants: d.variants?.length ?? 0,
    maxFx: d.fx?.length ?? 0, gateLimits, unit: 'slots', evidence: 'E3',
    source: 'scene/skeleton-lib spec 實查',
  };
  // node：既有 capacity 字串結構化；缺者由 variants/gates 推導
  else if (raw?.capacity) base = {
    spec: raw.capacity, gateLimits: parseLimits([raw.capacity, ...(d.gates ?? [])]),
    maxVariants: Array.isArray(d.variants) ? d.variants.length : 0,
    unit: 'items', evidence: parseLevel(raw.capacity) ?? 'E3', source: 'node capacity 原文結構化＋逐件複量（E3）',
    measured,
  };
  else base = {
    maxVariants: Array.isArray(d.variants) ? d.variants.length : 0,
    maxStates: measured?.maxStates ?? 0, maxDataFields: measured?.maxDataFields ?? 0,
    gateLimits, unit: 'items', evidence: 'E3',
    source: gateLimits.length ? 'gates ≤ 實查＋逐件複量（E3）' : '逐件複量 variants/states/dataFields 實查（E3，原繼承預設已複量）',
    measured,
  };
  return enrichCapacity(d, base, allDefs);
}

// ── states（既有保留；node 繼承母；scene 工具狀態 E4）──
export function statesFor(d, motherDef) {
  if (d.states?.length) return { states: d.states, statesSource: 'registry 實查' };
  if (d.domain === 'scene') return { states: ['idle', 'playing', 'paused', 'settled'], statesSource: '工具狀態推導（E4）' };
  if (motherDef?.states?.length) return { states: motherDef.states, statesSource: `繼承母節點 ${motherDef.id}` };
  return { states: ['default', 'hover', 'focus', 'disabled', 'empty'], statesSource: '通用互動狀態預設（E4）' };
}

// ── dataFields（slots/params 實查；node 繼承母型別表）──
const slotFields = slots => (slots ?? []).map(s => ({
  name: s.key ?? s.id, type: s.type ?? s.kind ?? 'string',
  required: !!s.required, scope: 'data', ...(s.dataBinding ? { dataBinding: s.dataBinding } : {}),
}));
export function dataFieldsFor(d, motherDef) {
  if (d.dataFields?.length) return d.dataFields;
  if (d.domain === 'web' || d.domain === 'scene') {
    const f = slotFields(d.slots);
    return f.length ? f : [{ name: 'id', type: 'string', required: true, scope: 'data' }];
  }
  if (d.domain === 'fx') return [
    ...(d.params ?? []).map(p => ({ name: p.key ?? p.name, type: 'number', required: false, scope: 'param', ...(p.unit ? { unit: p.unit } : {}) })),
    { name: 'durationMs', type: 'number', required: false, scope: 'param', unit: 'ms' },
    { name: 'strength', type: 'number', required: false, scope: 'param', unit: 'level' },
  ];
  if (motherDef?.dataFields?.length) return motherDef.dataFields;
  return [
    { name: 'id', type: 'string', required: false, scope: 'data' },
    { name: 'title', type: 'string', required: true, scope: 'data' },
    { name: 'status', type: 'string', required: false, scope: 'data' },
  ];
}

// ── params（fx 缺者由 durationMs/strength 實查補；web 缺者由 token 真值補）──
export function paramsFor(d, tokens) {
  if (d.params?.length) return d.params;
  if (d.domain === 'fx') {
    const [lo, hi] = Array.isArray(d.durationMs) ? d.durationMs : [140, 240];
    return [
      { key: 'durationMs', label: '時長', min: lo, max: hi, def: Math.round((lo + hi) / 2), unit: 'ms' },
      { key: 'strength', label: '強度', min: 0, max: 5, def: d.strength ?? 2, unit: 'level' },
    ];
  }
  return tokens.map(k => ({
    name: TOKEN_DEFS[k].css, layer: 'design-token',
    default: TOKEN_DEFS[k].def, range: TOKEN_DEFS[k].range, unit: TOKEN_DEFS[k].unit,
    tokenKey: k, category: 'VERI 白模型 token 引用（推導）',
  }));
}

// ── evidence（來源可追；繼承明標；查不到 E4）──
export function evidenceFor(d, raw, motherDef, measured = null, researchRef = null) {
  if (raw?.source?.evidence || raw?.evidence) return {
    level: parseLevel(raw.source?.evidence) ?? 'E3', scope: 'node-spec-registered',
    source: raw.source?.kind ?? 'self-research', note: raw.evidence ?? raw.source.evidence,
  };
  if (d.domain === 'fx' && d.source) return { level: 'E3', scope: 'fx-translated-registered', source: d.source, note: 'fx library/web builder 逐顆轉譯登記實查' };
  if (d.domain === 'scene') return { level: 'E3', scope: 'scene-spec-registered', source: 'scene/skeleton-lib.mjs', note: '場景骨架 spec 實查' };
  if (d.domain === 'web' && d.params?.length) return {
    level: 'E3', scope: 'params-registered', source: 'web/token-params.mjs',
    note: `參數 ${d.params.length} 條註冊實查（${d.params[0].category ?? 'token 參數表'}）`,
    ...(measured ? { measured } : {}), ...(researchRef ? { researchRef } : {}),
  };
  if (d.domain === 'web' && measured) return {
    level: 'E3', scope: 'structure-render-measured',
    source: 'render/items 逐件量測＋RESEARCH recipes 對照',
    note: `defaults 量測下限 ${measured.defaultsMaxItems} 件、render ${measured.renderBytes}B/${measured.renderElements} 元素、槽 ${measured.slots}・variant ${measured.variants}；RESEARCH ${researchRef ?? '查不到對應類'}；美學參數未逐件評分、capacity 上限仍 E4`,
    measured, researchRef,
  };
  if (motherDef?.evidence) return { ...motherDef.evidence, inheritedFrom: motherDef.id };
  return { level: 'E4', scope: 'induction', source: '工程歸納', note: '無逐件量測，排 BACKLOG' };
}

// ── gates（既有保留；scene 補工具門禁）──
export function gatesFor(d) {
  if (d.gates?.length) return d.gates;
  if (d.domain === 'scene') return ['必填槽位缺值擋', '容量超量擋（slots/variants/fx）', 'registry 外效果擋', '零無限循環、落定停 rAF'];
  return ['容量超量擋', 'registry 外元件擋', '左線強調禁用（E1）'];
}

// ── 母節點 74 dataFields（v8 母清單；有 node 型別表沿用，空缺母由槽位/variant 推導 E4）──
export function motherDefinitions(nodeDefs) {
  const byId = Object.fromEntries(nodeDefs.map(n => [n.id, n]));
  return NODE_STANDARD_V8.mothers.map(m => {
    const own = byId[m.id];
    const dataFields = own?.dataFields?.length ? own.dataFields : [
      { name: 'id', type: 'string', required: false, scope: 'data' },
      { name: 'title', type: 'string', required: true, scope: 'data' },
      ...(m.slots ?? []).map(s => ({ name: s, type: 'slot', required: false, scope: 'slot' })),
      { name: 'variant', type: 'string', required: false, scope: 'context' },
    ];
    return {
      id: m.id, kind: m.kind, group: m.group, name: m.name, reserved: !!m.reserved,
      slots: m.slots ?? [], variants: (m.variants ?? []).map(v => v.id ?? v),
      dataFields, dataFieldsSource: own?.dataFields?.length ? 'node 型別表實查' : 'v8 槽位推導（E4，空缺母待實裝複量）',
      tokens: tokensFor({ domain: m.kind === 'effect' ? 'fx' : 'web', mother: m.id, id: m.id, category: '敘事揭曉' }),
    };
  });
}
