// VERI 純定義層（2026-12-22 直接白模型重寫，批4–6 終態一次到位）
// 每筆照 contract.mjs v2：capacity/states/dataFields/tokens/evidence/gates/
// params/renderRef 全必填 582/582；推導邏輯在 white-model.mjs，來源逐欄標
// E3 實查/繼承、E4 歸納。定義不含 render 函數、不含 css、不含 hex。
import { REGISTRY } from './web/registry.mjs';
import { SKELETON_SPEC } from './scene/skeleton-lib.mjs';
import { REWRITE_BY_LEGACY, REWRITE_STATS, ALIAS_368 } from './web/clean-rewrite.mjs';
import {
  capacityFor, statesFor, dataFieldsFor, tokensFor, evidenceFor, gatesFor,
  paramsFor, motherDefinitions,
} from './white-model.mjs';
import { measureWeb, researchRefFor } from './measure.mjs';
import { CAPACITY_SAMPLES, tiersFor } from './capacity.mjs';
import { CALIBRATION, CALIBRATION_CAPACITY, CALIBRATION_RETURN_STATS } from './calibration-return.mjs';
import { IMPLEMENTED_DEFS, IMPLEMENTED_MOTHERS, PREPARED_STATS } from './prepared.mjs';
import { FXLIB_NODE_DEFS, FXLIB_FX_NODES, FXLIB_RECIPE_NODES, FXLIB_NODE_STATS } from './fxlib-nodes.mjs';
export { FXLIB_NODE_DEFS, FXLIB_FX_NODES, FXLIB_RECIPE_NODES, FXLIB_NODE_STATS };
import { MERGED_FX_NODES, MERGED_FX_STATS } from './merged-fx-nodes.mjs';
export { MERGED_FX_NODES, MERGED_FX_STATS };
import { FORMULA_NODES, FORMULA_STATS } from './formula-nodes.mjs';
export { FORMULA_NODES, FORMULA_STATS };
import { FX81_NODES, FX81_STATS } from './fx81-nodes.mjs';
export { FX81_NODES, FX81_STATS };
// prepared 80 件已逐件實作註冊（2026-12-22），PREPARED_DEFS 改實作版全合約定義
export const PREPARED_DEFS = IMPLEMENTED_DEFS;
export { IMPLEMENTED_DEFS, IMPLEMENTED_MOTHERS, PREPARED_STATS, CALIBRATION_RETURN_STATS };

const cleanSlots = slots => (slots ?? []).map(s => {
  const o = { key: s.key ?? s.id, type: s.type ?? s.kind ?? 'string' };
  if (s.required !== undefined) o.required = s.required;
  if (s.dataBinding) o.dataBinding = s.dataBinding;
  return o;
});
const identity = (domain, legacyId, standard) => {
  const r = REWRITE_BY_LEGACY[`${domain}:${legacyId}`];
  if (!r) return {
    uid: `${domain}:${legacyId}`, id: legacyId,
    canonicalId: standard?.canonicalId ?? ALIAS_368[`${domain}:${legacyId}`] ?? null,
    aliases: [],
  };
  return {
    uid: `${domain}:${r.cleanId}`, id: r.cleanId, legacyId,
    canonicalId: r.canonicalId, aliases: [legacyId],
    rewritten: r.level, pollutionType: r.pollutionType, composes: r.composes,
  };
};

// ── 原始定義（registry/spec 實查）──
const rawWeb = REGISTRY.skeletons.map(s => ({
  ...identity('web', s.id, s.standard), domain: 'web', renderTarget: 'dom', kind: s.kind,
  category: s.category, label: s.label,
  mother: s.standard?.mother ?? null, variant: s.standard?.variant ?? null,
  slots: cleanSlots(s.slots), variants: s.variants, searchable: s.searchable,
  states: s.states, gates: s.gates, params: s.params,
  ...(s.branch && !identity('web', s.id, s.standard).composes ? { composes: s.branch.composes ?? s.branch } : {}),
  ...(s.branch ? { branch: s.branch } : {}),
  renderRef: `render/items/web-${s.id}.mjs#entry`, _raw: s,
}));
const rawFx = REGISTRY.effects.map(e => ({
  ...identity('fx', e.id, e.standard), domain: 'fx', renderTarget: 'css', kind: e.kind,
  category: e.category, label: e.label,
  mother: e.standard?.mother ?? null, variant: e.standard?.variant ?? null,
  durationMs: e.durationMs, strength: e.strength, source: e.source, wire: e.wire,
  states: e.states, gates: e.gates, params: e.params,
  renderRef: `render/items/fx-${e.id}.mjs#entry`, _raw: e,
}));
const rawNode = REGISTRY.nodes.map(n => ({
  uid: `node:${n.id}`, domain: 'node', renderTarget: 'none', id: n.id, kind: n.kind,
  category: n.category, label: n.label, variants: n.variants,
  ...(n.states ? { states: n.states } : {}),
  ...(n.gates ? { gates: n.gates } : {}),
  ...(n.dataFields ? { dataFields: n.dataFields } : {}),
  dependencies: n.dependencies, version: n.version, deprecated: n.deprecated,
  renderRef: `render/${({ form: 'input' })[String(n.id).split(/[.-]/)[0]] ?? String(n.id).split(/[.-]/)[0]}-node-render.mjs#${n.id}`,
  _raw: n,
}));
const rawScene = Object.entries(SKELETON_SPEC).map(([id, spec]) => ({
  uid: `scene:${id}`, domain: 'scene', renderTarget: 'canvas', id, kind: 'scene-skeleton',
  slots: cleanSlots(spec.slots),
  variants: (spec.variants ?? []).map(v => ({ id: v.id, label: v.label, when: v.when })),
  fx: (spec.fx ?? []).map(f => ({ id: f.id, effect: f.effect, slotId: f.slotId, strength: f.strength, durationMs: f.durationMs })),
  renderRef: `scene/skeleton-lib.mjs#${id}`, _raw: spec,
}));

// ── 白模型補齊（white-model.mjs 推導，逐欄標來源）──
const RAW_ALL = [...rawWeb, ...rawFx, ...rawNode, ...rawScene];
const nodeById = Object.fromEntries(rawNode.map(n => [n.id, n]));
const motherOf = d => d.domain === 'node' ? nodeById[String(d.id).split(/[.-]/)[0]] : null;
const NODE_RENDER = ['card', 'list', 'button', 'nav', 'input', 'progress', 'modal', 'toast', 'search', 'typography', 'table', 'picker', 'timeline', 'media', 'drawer'];
function enrich(d) {
  const { _raw, ...base } = d;
  const motherDef = motherOf(base);
  const gates = gatesFor(base);
  const withGates = { ...base, gates };
  const tokens = tokensFor(withGates);
  const params = paramsFor(withGates, tokens);
  const { states, statesSource } = statesFor(withGates, motherDef);
  const dataFields = dataFieldsFor({ ...withGates, params }, motherDef);
  const measured = base.domain === 'web' ? measureWeb(base.legacyId ?? base.id)
    : base.domain === 'node' ? {
        maxVariants: Array.isArray(base.variants) ? base.variants.length : 0,
        maxStates: states.length, maxDataFields: dataFields.length,
        evidence: 'E3', source: 'node 定義逐件複量（variants/states/dataFields 實查）',
      } : null;
  const renderParts = base.rewritten === 'split' && base.composes?.length
    ? base.composes.map(m => ({
        mother: m,
        renderRef: NODE_RENDER.includes(m) ? `render/${m}-node-render.mjs` : `mother:${m}`,
      })) : undefined;
  return {
    ...withGates,
    ...(renderParts ? { renderParts } : {}),
    capacity: (() => { const c = capacityFor(withGates, _raw, measured, RAW_ALL); const g = CALIBRATION_CAPACITY[base.uid] ?? CALIBRATION_CAPACITY[`${base.domain}:${base.legacyId ?? base.id}`]; if (!g) return c; const hard = CAPACITY_SAMPLES[base.uid]?.hard ?? g.maxItems ?? c.hard; const { sweet, soft } = tiersFor(hard, CAPACITY_SAMPLES[base.uid], base.uid); return { ...c, maxItems: hard, maxSlots: g.maxSlots, maxVariants: g.maxVariants, unit: g.unit, evidence: CAPACITY_SAMPLES[base.uid] && c.evidence === 'E4' ? 'E4' : g.evidence, source: g.source, calibrationCapacity: true, hard, sweet, soft }; })(),
    states, statesSource, dataFields, tokens, params,
    evidence: (() => { const e = evidenceFor(withGates, _raw, motherDef && { ...motherDef, evidence: evidenceFor(motherDef, motherDef._raw, null) }, measured, base.domain === 'web' ? researchRefFor(base.mother) : null); const g = CALIBRATION[base.uid] ?? CALIBRATION[`${base.domain}:${base.legacyId ?? base.id}`]; return g ? { ...e, level: g.level, source: g.level === 'E4' ? `查不到（Calibration 校準降級，排 BACKLOG）：${g.note}` : g.source, calibration: { note: g.note, landing: g['落點'], by: 'calibration-veri-white-return 2026-12-22' } } : e; })(),
  };
}
export const WEB_SKELETON_DEFS = rawWeb.map(enrich);
export const EFFECT_DEFS = rawFx.map(enrich);
export const NODE_DEFS = rawNode.map(enrich);
export const SCENE_SKELETON_DEFS = rawScene.map(enrich);
export const DEFINITIONS = [...WEB_SKELETON_DEFS, ...EFFECT_DEFS, ...NODE_DEFS, ...SCENE_SKELETON_DEFS];
export const MOTHER_DEFS = motherDefinitions(NODE_DEFS).map(m => IMPLEMENTED_MOTHERS.includes(m.id)
  ? { ...m, reserved: false, implemented: true, dataFieldsSource: '空缺母已實作（2026-12-22），槽位沿 v8 定義 E4' } : m);
export const definitionByUid = uid => DEFINITIONS.find(d => d.uid === uid) ?? FXLIB_NODE_DEFS.find(d => d.uid === uid) ?? null;
export const definitionByKey = key =>
  DEFINITIONS.find(d => d.uid === key || d.canonicalId === key) ?? FXLIB_NODE_DEFS.find(d => d.uid === key || d.canonicalId === key || d.id === key) ?? MERGED_FX_NODES.find(d => d.uid === key || d.id === key) ?? FORMULA_NODES.find(d => d.uid === key || d.id === key) ?? FX81_NODES.find(d => d.uid === key || d.id === key) ??
  DEFINITIONS.find(d => d.legacyId && `${d.domain}:${d.legacyId}` === key) ??
  DEFINITIONS.filter(d => d.id === key || d.legacyId === key || d.aliases?.includes(key));

const rate = f => { const n = DEFINITIONS.filter(f).length; return { n, total: DEFINITIONS.length, pct: +(n / DEFINITIONS.length * 100).toFixed(1) }; };
export const COVERAGE_RATES = {
  capacity: rate(d => d.capacity && typeof d.capacity === 'object'),
  states: rate(d => d.states?.length),
  dataFields: rate(d => d.dataFields?.length),
  tokens: rate(d => d.tokens?.length),
  evidence: rate(d => d.evidence?.level),
  gates: rate(d => d.gates?.length),
  params: rate(d => d.params?.length),
};
export const DEFINITION_STATS = {
  webSkeletons: WEB_SKELETON_DEFS.length,
  effects: EFFECT_DEFS.length,
  nodes: NODE_DEFS.length,
  sceneSkeletons: SCENE_SKELETON_DEFS.length,
  total: DEFINITIONS.length,
  unmountedWeb: WEB_SKELETON_DEFS.filter(d => !d.mother).length,
  unmountedFx: EFFECT_DEFS.filter(d => !d.mother).length,
  statesCount: DEFINITIONS.filter(d => d.states?.length).length,
  gatesCount: DEFINITIONS.filter(d => d.gates?.length).length,
  mothers: MOTHER_DEFS.length,
  mothersWithDataFields: MOTHER_DEFS.filter(m => m.dataFields?.length).length,
  nonE4: DEFINITIONS.filter(d => d.evidence.level !== 'E4').length,
  e4: DEFINITIONS.filter(d => d.evidence.level === 'E4').length,
  capacityE4: DEFINITIONS.filter(d => d.capacity.evidence === 'E4').length,
  capacityMeasured: DEFINITIONS.filter(d => d.capacity.measured?.evidence === 'E3').length,
  capacityTiers: DEFINITIONS.filter(d => d.capacity.sweet <= d.capacity.soft && d.capacity.soft <= d.capacity.hard && d.capacity.hard >= 1).length,
  capacityAxis: DEFINITIONS.filter(d => ['item', 'row', 'col', 'cell', 'line'].includes(d.capacity.axis)).length,
  capacityEscalate: DEFINITIONS.filter(d => d.capacity.escalateTo?.length && d.capacity.escalateTo.every(t => DEFINITIONS.some(x => x.uid === t) && !d.capacity.escalateTo.includes(d.uid))).length,
  capacityDensity: DEFINITIONS.filter(d => d.capacity.density?.soft <= d.capacity.density?.hard).length,
  capacityStressDoc: DEFINITIONS.filter(d => d.capacity.stressDoc === `stress/stress-wall.html#${d.uid}`).length,
  capacityTiersE3: DEFINITIONS.filter(d => d.capacity.tiersEvidence === 'E3').length,
  capacityDensityE3: DEFINITIONS.filter(d => d.capacity.density.evidence === 'E3').length,
  capacityDerivationLeft: DEFINITIONS.filter(d => /50%|75%/.test(d.capacity.tiersSource)).length,
  renderItems: DEFINITIONS.filter(d => d.renderRef.startsWith('render/items/')).length,
  splitRenderParts: DEFINITIONS.filter(d => d.rewritten === 'split' && d.renderParts?.length >= 2).length,
  coverage: COVERAGE_RATES,
  prepared: PREPARED_DEFS.length,
  preparedImplemented: PREPARED_STATS.implemented,
  preparedMothers: PREPARED_STATS.mothers,
  totalImplemented: DEFINITIONS.length + PREPARED_STATS.implemented,
  calibrationReturn: CALIBRATION_RETURN_STATS,
  batch3: {
    ...REWRITE_STATS,
    rewrittenInDefinitions: DEFINITIONS.filter(d => d.rewritten).length,
    splitWithComposes: DEFINITIONS.filter(d => d.rewritten === 'split' && d.composes?.length >= 2).length,
  },
};
