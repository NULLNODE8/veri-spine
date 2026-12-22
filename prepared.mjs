// VERI prepared 80 件實作註冊（2026-12-22 18:54 使用者定空缺母都做出來）
// 空缺母 24（web 14＋fx 10）＋藍圖 56（web 36＋fx 20）逐件 render 實作後
// 以全合約定義註冊：capacity 三段/states/dataFields/tokens/evidence/gates/
// params/renderRef 八欄齊，status implemented。定義不含 render/css/hex。
// 證據誠實：設計內容/容量/時長 E4 工程歸納排 BACKLOG；render 結構量測 E3
// 只標在 capacity.measured，不把整件證據灌水成 E3。582 正本不動。
import { PREPARED_DEFS as RAW_PREPARED } from './calibration-return.mjs';
import { PREPARED_MEASURED } from './prepared-measured.mjs';

const domainOf = d => (d.mother.startsWith('fx-') ? 'fx' : 'web');
const uidOf = d => `${domainOf(d)}:${d.id}`;
// escalateTo：同母較大容量優先，否則同域最大容量件（真 id 實查，語意 E4）
function escalateFor(d) {
  const same = RAW_PREPARED.filter(x => x.mother === d.mother && x.id !== d.id)
    .sort((a, b) => b.capacity.maxItems - a.capacity.maxItems);
  if (same.length && same[0].capacity.maxItems > d.capacity.maxItems) return [uidOf(same[0])];
  const domain = RAW_PREPARED.filter(x => domainOf(x) === domainOf(d) && x.id !== d.id)
    .sort((a, b) => b.capacity.maxItems - a.capacity.maxItems);
  return [uidOf(domain[0])];
}
const tiers = hard => hard <= 1
  ? { sweet: 1, soft: 1, hard: 1 }
  : { sweet: Math.max(1, Math.ceil(hard / 3)), soft: Math.max(2, Math.ceil(hard * 2 / 3)), hard };

export const IMPLEMENTED_DEFS = RAW_PREPARED.map(d => {
  const domain = domainOf(d);
  const uid = uidOf(d);
  const hard = d.capacity.maxItems;
  const t = tiers(hard);
  const measured = PREPARED_MEASURED[uid];
  return {
    uid, preparedUid: d.uid, id: d.id, domain, renderTarget: domain === 'fx' ? 'css' : 'dom',
    kind: domain === 'fx' ? 'effect' : 'skeleton',
    mother: d.mother, variant: d.variant, slots: d.slots,
    status: 'implemented',
    capacity: {
      maxItems: hard, unit: 'items', evidence: 'E4',
      measured: { defaultsMaxItems: measured?.defaultsItems ?? 1, renderBytes: measured?.renderBytes ?? 0, evidence: 'E3' },
      axis: 'item', ...t, hardSource: 'prepared maxItems 沿用（E4，排 BACKLOG 渲染複量）',
      tiersEvidence: 'E4', tiersSource: 'hard 推導三段（E4，未逐件渲染量測，排 BACKLOG）',
      escalateTo: escalateFor(d), escalateNote: '過量改同母/同域較大容量件（語意 E4）', escalateEvidence: 'E4',
      density: { axis: 'item', soft: 24, hard: 48, unit: '字/件', evidence: 'E4' },
      stressDoc: `stress/stress-wall.html#${uid}`,
      adapt: { mode: 'reflow', narrow: '手機 1 欄重排（現行規則）', evidence: 'E2' },
    },
    states: d.states, statesSource: 'prepared 定義沿用（E4）',
    dataFields: d.dataFields, tokens: d.tokens,
    evidence: {
      level: 'E4', scope: 'prepared-implemented',
      source: `實作 render/items/${domain}-${d.id}.mjs（2026-12-22）；設計內容歸納自 ${d.evidence.source}`,
    },
    gates: ['容量超 hard 硬擋並指名 escalateTo', '左線排除', '字級 13/16/20 三階', '手機 1 欄', 'prefers-reduced-motion 停動效'],
    params: domain === 'fx'
      ? [{ name: '--d', layer: 'effect', default: 'defDuration', range: [80, 2000], unit: 'ms' }]
      : [{ name: '--space-4', layer: 'design-token', default: 16, range: [2, 64], unit: 'px' }],
    renderRef: `render/items/${domain}-${d.id}.mjs#entry`,
  };
});
export const IMPLEMENTED_MOTHERS = [...new Set(IMPLEMENTED_DEFS.map(d => d.mother))];
export const PREPARED_STATS = {
  total: IMPLEMENTED_DEFS.length,
  mothers: IMPLEMENTED_MOTHERS.length,
  blueprints: IMPLEMENTED_DEFS.length - IMPLEMENTED_MOTHERS.length,
  web: IMPLEMENTED_DEFS.filter(d => d.domain === 'web').length,
  fx: IMPLEMENTED_DEFS.filter(d => d.domain === 'fx').length,
  implemented: IMPLEMENTED_DEFS.filter(d => d.status === 'implemented' && d.renderRef).length,
};
export const implementedByKey = key =>
  IMPLEMENTED_DEFS.find(d => d.uid === key || d.preparedUid === key || d.id === key) ?? null;
