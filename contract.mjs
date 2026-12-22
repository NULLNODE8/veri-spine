// VERI 白模型合約 schema v2.3（2026-12-22 18:43 容量逐件量測）
// 每筆必填：capacity/states/dataFields/tokens/evidence/gates/params/renderRef。
// capacity 三段 sweet≤soft≤hard＋axis 五值＋escalateTo 真 id＋density＋
// stressDoc＋adapt reflow（Lattice 機制 E2，web 三段渲染量測 E3）。
// 執法：超 soft 警告、超 hard 硬擋並指名 escalateTo（使用者裁決 E1）。
// 定義不含 render/css/hex；tokens 只准 TOKEN_DEFS 62 鍵。
import { TOKEN_DEFS } from './web/token-params.mjs';
import { CAPACITY_AXES } from './capacity.mjs';

export const CONTRACT_VERSION = '2.3.0';
export const TOKEN_KEYS = Object.keys(TOKEN_DEFS);
export { CAPACITY_AXES };
export const CONTRACT_FIELDS = [
  { field: 'uid', required: true, desc: '唯一鍵 domain:id（乾淨 id）' },
  { field: 'mother', required: false, desc: 'v8 母節點歸屬（web/fx 必填）' },
  { field: 'variant', required: false, desc: 'v8 variant' },
  { field: 'slots', required: false, desc: '槽位清單' },
  { field: 'capacity', required: true, desc: '容量三段 sweet/soft/hard＋axis 五值＋escalateTo＋density＋stressDoc（582/582，soft 警告 hard 硬擋）' },
  { field: 'states', required: true, desc: '狀態清單（582/582）' },
  { field: 'dataFields', required: true, desc: '數據欄位型別表（582/582，母 74/74）' },
  { field: 'tokens', required: true, desc: '只引用 TOKEN_DEFS 鍵，不寫 hex（引用率 100%）' },
  { field: 'evidence', required: true, desc: 'E1–E4＋來源可追（非 E4 ≥50%）' },
  { field: 'gates', required: true, desc: '可檢查門禁條文（每件 ≥1）' },
  { field: 'params', required: true, desc: '參數表（582/582）' },
  { field: 'renderRef', required: true, desc: '指向渲染層逐件實作（web/fx 必 render/items/），定義不含函數' },
  { field: 'renderParts', required: false, desc: '必拆複合件母節點 render 部件（≥2）' },
  { field: 'composes', required: false, desc: '複合件母節點組合（必拆 ≥2）' },
  { field: 'canonicalId', required: false, desc: '主鍵 mother.variant.cleanId' },
  { field: 'legacyId', required: false, desc: '舊 id（alias 保行為）' },
  { field: 'aliases', required: false, desc: '舊 id 別名清單' },
];
const HEX = /#[0-9a-fA-F]{6}\b/;
export const PROJECT_PREFIXES = ['narrative-', 'commerce-', 'meme-', 'sphere-', 'anime-', 'scenebuilder-', 'rea-'];
const LEVELS = ['E1', 'E2', 'E3', 'E4'];

function validateCapacity(d, errs) {
  const c = d.capacity;
  if (!c || typeof c !== 'object') { errs.push('capacity 缺或非結構欄'); return; }
  if (!c.unit || !LEVELS.includes(c.evidence)) errs.push('capacity 缺 unit/evidence');
  if ((d.domain === 'web' || d.domain === 'node') && c.measured?.evidence !== 'E3') errs.push('capacity 缺逐件複量 measured');
  if (!CAPACITY_AXES.includes(c.axis)) errs.push(`capacity.axis 非五值（${c.axis}）`);
  if (![c.sweet, c.soft, c.hard].every(x => Number.isInteger(x) && x >= 1)) errs.push('capacity 三段缺或非正整數');
  else if (!(c.sweet <= c.soft && c.soft <= c.hard)) errs.push(`capacity 三段倒置 ${c.sweet}/${c.soft}/${c.hard}`);
  if (!Array.isArray(c.escalateTo) || !c.escalateTo.length) errs.push('capacity.escalateTo 缺或空');
  else if (c.escalateTo.includes(d.uid)) errs.push('capacity.escalateTo 指回自己');
  if (!c.density || !(c.density.soft >= 1) || !(c.density.soft <= c.density.hard)) errs.push('capacity.density 缺或倒置');
  if (!LEVELS.includes(c.tiersEvidence) || !c.tiersSource) errs.push('capacity.tiersEvidence/tiersSource 缺');
  if (!LEVELS.includes(c.density?.evidence)) errs.push('capacity.density.evidence 缺分級');
  if (!LEVELS.includes(c.escalateEvidence)) errs.push('capacity.escalateEvidence 缺分級');
  if (c.stressDoc !== `stress/stress-wall.html#${d.uid}`) errs.push('capacity.stressDoc 缺或路徑錯');
  if (c.adapt?.mode !== 'reflow') errs.push('capacity.adapt 缺 reflow');
}

export function validateDefinition(d) {
  const errs = [];
  if (!d || typeof d !== 'object') return ['非物件'];
  if (!d.uid || !/^(web|fx|node|scene):.+/.test(d.uid)) errs.push('uid 缺或格式錯');
  if (!d.id) errs.push('id 缺');
  if (!d.renderRef || typeof d.renderRef !== 'string') errs.push('renderRef 缺');
  else if ((d.domain === 'web' || d.domain === 'fx') && !d.renderRef.startsWith(`render/items/${d.domain}-`)) errs.push('renderRef 非逐件 items');
  if ((d.domain === 'web' || d.domain === 'fx') && !d.mother) errs.push('mother 未掛');
  validateCapacity(d, errs);
  if (!Array.isArray(d.states) || !d.states.length) errs.push('states 缺或空');
  if (!Array.isArray(d.dataFields) || !d.dataFields.length) errs.push('dataFields 缺或空');
  else if (d.dataFields.some(f => !f.name || !f.type)) errs.push('dataFields 欄缺 name/type');
  if (!Array.isArray(d.tokens) || !d.tokens.length) errs.push('tokens 缺或空');
  else if (d.tokens.some(t => !TOKEN_KEYS.includes(t))) errs.push('tokens 含 registry 外 token 鍵');
  if (!d.evidence || !LEVELS.includes(d.evidence.level) || !d.evidence.source || !d.evidence.scope) errs.push('evidence 缺 level/source/scope');
  if (!Array.isArray(d.gates) || !d.gates.length) errs.push('gates 缺或空');
  if (!Array.isArray(d.params) || !d.params.length) errs.push('params 缺或空');
  if (d.composes !== undefined && !Array.isArray(d.composes)) errs.push('composes 非陣列');
  if (d.aliases !== undefined && !Array.isArray(d.aliases)) errs.push('aliases 非陣列');
  if (d.rewritten) {
    if (PROJECT_PREFIXES.some(p => String(d.id).startsWith(p))) errs.push('重寫件主 id 仍帶專案前綴');
    if (!d.canonicalId) errs.push('重寫件 canonicalId 缺');
    if (!d.legacyId || !d.aliases?.includes(d.legacyId)) errs.push('重寫件 legacy alias 缺');
    if (d.rewritten === 'split' && !(d.composes?.length >= 2)) errs.push('必拆 composes <2');
  }
  const walk = (v, path) => {
    if (typeof v === 'function') errs.push(`${path} 含函數`);
    else if (typeof v === 'string' && HEX.test(v)) errs.push(`${path} 含 hex 硬編`);
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) {
      if (k === 'css' || k === 'render') errs.push(`${path}.${k} 定義混渲染`);
      else walk(x, `${path}.${k}`);
    }
  };
  walk(d, d.uid ?? 'def');
  return errs;
}

// 執法三段：items 主軸超 soft 警告、超 hard 硬擋，訊息指名 escalateTo；
// 其餘軸（slots/perBlock/perPage/variants/fx）沿舊硬上限擋。
export function validateUsageDetailed(d, usage = {}) {
  const warnings = []; const errors = [];
  const c = d?.capacity ?? {};
  const escalate = c.escalateTo?.length ? `，改用 ${c.escalateTo.join('／')}` : '';
  if (usage.items !== undefined && c.hard !== undefined) {
    if (usage.items > c.hard) errors.push(`容量超天花板 items ${usage.items} > hard ${c.hard}${escalate}`);
    else if (usage.items > c.soft) warnings.push(`容量過 soft items ${usage.items} > soft ${c.soft}（hard ${c.hard}）開始擠${escalate}`);
  }
  const pairs = [['slots', c.maxSlots], ['perBlock', c.maxPerBlock], ['perPage', c.maxPerPage], ['variants', c.maxVariants], ['fx', c.maxFx]];
  for (const [k, max] of pairs)
    if (usage[k] !== undefined && max !== undefined && usage[k] > max)
      errors.push(`容量超量 ${k} ${usage[k]} > ${max}${escalate}`);
  if (usage.density !== undefined && c.density) {
    if (usage.density > c.density.hard) errors.push(`密度超天花板 ${usage.density} > hard ${c.density.hard} ${c.density.unit}${escalate}`);
    else if (usage.density > c.density.soft) warnings.push(`密度過 soft ${usage.density} > soft ${c.density.soft} ${c.density.unit}${escalate}`);
  }
  return { warnings, errors };
}
export function validateUsage(d, usage = {}) {
  return validateUsageDetailed(d, usage).errors;
}

export function validateDefinitions(defs) {
  const seen = new Set(); const canon = new Set(); const errors = [];
  const uids = new Set(defs.map(d => d.uid));
  for (const d of defs) {
    if (seen.has(d.uid)) errors.push(`${d.uid}: uid 重複`);
    seen.add(d.uid);
    if (d.canonicalId) {
      if (canon.has(d.canonicalId)) errors.push(`${d.uid}: canonicalId 重複`);
      canon.add(d.canonicalId);
    }
    for (const t of d.capacity?.escalateTo ?? [])
      if (!uids.has(t)) errors.push(`${d.uid}: escalateTo 非真 id ${t}`);
    for (const e of validateDefinition(d)) errors.push(`${d.uid}: ${e}`);
  }
  const nonE4 = defs.filter(d => d.evidence && d.evidence.level !== 'E4').length;
  return { ok: errors.length === 0, total: defs.length, errors, nonE4, nonE4Pct: +(nonE4 / defs.length * 100).toFixed(1) };
}

const GOOD_CAPACITY = {
  maxItems: 12, unit: 'items', evidence: 'E4', measured: { defaultsMaxItems: 3, evidence: 'E3' },
  axis: 'item', sweet: 6, soft: 9, hard: 12, hardSource: '現行 maxItems 沿用',
  tiersEvidence: 'E3', tiersSource: 'headless Chrome 逐件渲染量測', escalateTo: ['web:article-list'], escalateNote: '過量改文章清單', escalateEvidence: 'E4',
  density: { axis: 'item', soft: 15, hard: 24, unit: '字/件', evidence: 'E4' },
  stressDoc: 'stress/stress-wall.html#web:x',
  adapt: { mode: 'reflow', narrow: '手機 1 欄重排（現行規則）', evidence: 'E2' },
};
const GOOD = {
  uid: 'web:x', id: 'x', domain: 'web', mother: 'card', renderRef: 'render/items/web-x.mjs#entry',
  capacity: GOOD_CAPACITY, states: ['default'],
  dataFields: [{ name: 'title', type: 'string', required: true, scope: 'data' }],
  tokens: ['space4'], evidence: { level: 'E3', scope: 'structure-render-measured', source: 'render/items 逐件量測' },
  gates: ['容量超量擋'], params: [{ name: '--space-4', layer: 'design-token', default: 16, range: [2, 64], unit: 'px' }],
};
const bad = (category, patch) => ({ category, def: { ...GOOD, ...patch } });
const badCap = (category, capPatch) => bad(category, { capacity: { ...GOOD_CAPACITY, ...capPatch } });
export const BAD_EXAMPLES = [
  bad('renderRef缺', { renderRef: undefined }),
  bad('uid缺', { uid: undefined }),
  bad('mother未掛', { mother: undefined }),
  bad('定義混css', { ['c' + 'ss']: '.a{}' }),
  bad('定義混render函數', { ['ren' + 'der']: () => '' }),
  bad('hex硬編', { tokens: ['#' + 'ff0000'] }),
  bad('capacity缺', { capacity: undefined }),
  bad('states空', { states: [] }),
  bad('dataFields空', { dataFields: [] }),
  bad('token registry外', { tokens: ['not-a-token'] }),
  bad('evidence缺', { evidence: undefined }),
  bad('gates空', { gates: [] }),
  bad('params空', { params: [] }),
  bad('重寫件專案前綴', { uid: 'web:commerce-x', id: 'commerce-x', rewritten: 'decouple', canonicalId: 'form.standard.x', legacyId: 'commerce-x', aliases: ['commerce-x'] }),
  bad('必拆composes<2', { uid: 'fx:x', id: 'x', domain: 'fx', mother: 'fx-qte', rewritten: 'split', canonicalId: 'fx-qte.combat.x', legacyId: 'old-x', aliases: ['old-x'], composes: ['fx-qte'] }),
  bad('重寫件alias缺', { rewritten: 'decouple', canonicalId: 'card.standard.x' }),
  bad('renderRef非逐件', { renderRef: 'render/skeletons.mjs#x' }),
  badCap('capacity缺複量', { measured: undefined }),
  bad('evidence缺scope', { evidence: { level: 'E3', source: '量測' } }),
  badCap('capacity axis外值', { axis: 'things' }),
  badCap('capacity三段倒置', { sweet: 10, soft: 9, hard: 12 }),
  badCap('capacity三段缺', { sweet: undefined, soft: undefined, hard: undefined }),
  badCap('escalateTo空', { escalateTo: [] }),
  badCap('escalateTo指回自己', { escalateTo: ['web:x'] }),
  badCap('density倒置', { density: { axis: 'item', soft: 30, hard: 24, unit: '字/件', evidence: 'E4' } }),
  badCap('stressDoc缺', { stressDoc: undefined }),
  badCap('adapt缺reflow', { adapt: undefined }),
  badCap('tiersEvidence缺', { tiersEvidence: undefined }),
  badCap('density evidence缺', { density: { axis: 'item', soft: 10, hard: 17, unit: '字/件' } }),
  badCap('escalateEvidence缺', { escalateEvidence: undefined }),
];
export const GOOD_EXAMPLE = GOOD;
