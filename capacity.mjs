// VERI 容量白模型（2026-12-22 18:35 使用者定重寫，照 RESEARCH 蒸餾 Lattice 機制 E2）
// 三段 sweet 最佳／soft 還可／hard 天花板；超 soft 警告、超 hard 硬擋並指名
// escalateTo 改用哪支；density 每件內容量；stressDoc 天花板樣本；adapt reflow。
// 機制定義 E2；2026-12-22 18:43 逐件量測取代推導：web 183 headless Chrome
// 渲染量測 sweet/soft（E3）、density 中文複量、escalateTo 容量校準，
// 資料在 capacity-measured.mjs（capacity-measure.mjs 生成）。
import { CAPACITY_MEASURED } from './capacity-measured.mjs';
export { CAPACITY_MEASURED };
export const CAPACITY_AXES = ['item', 'row', 'col', 'cell', 'line'];

// RESEARCH 蒸餾樣本 12 件（蒸餾參數-lattice容量.json 原值，hard 採樣本語意上限）
export const CAPACITY_SAMPLES = {
  'web:shop-grid': { axis: 'item', sweet: 12, soft: 18, hard: 24, escalateTo: ['web:ledger-list', 'web:data-table'], note: '商品格超過 24 件讀成牆，改清單/表格' },
  'web:gallery-grid': { axis: 'item', sweet: 12, soft: 18, hard: 24, escalateTo: ['web:works-list'], note: '圖牆過量改作品清單' },
  'web:faq-list': { axis: 'row', sweet: 6, soft: 8, hard: 12, escalateTo: ['web:article-list'], note: 'FAQ 過長改文章清單分頁' },
  'web:price-table': { axis: 'row', sweet: 4, soft: 6, hard: 8, escalateTo: ['web:comparison-table', 'web:drilldown-table'], note: '方案列過多改比較表' },
  'web:team-members': { axis: 'item', sweet: 6, soft: 9, hard: 12, escalateTo: ['web:speaker-grid'], note: '人物卡過量改講者格' },
  'web:logo-wall': { axis: 'cell', sweet: 12, soft: 18, hard: 24, escalateTo: ['web:sponsor-wall'], note: 'logo 牆過量改贊助牆分級' },
  'web:tabs-panel': { axis: 'col', sweet: 4, soft: 5, hard: 6, escalateTo: ['web:sidebar-nav'], note: '分頁過多改側欄導覽' },
  'web:carousel': { axis: 'item', sweet: 3, soft: 4, hard: 5, escalateTo: ['web:gallery-grid'], note: '輪播超過 5 張改圖牆（Lattice 範例 3/4/5 同形）' },
  'web:restaurant-menu': { axis: 'row', sweet: 12, soft: 18, hard: 24, escalateTo: ['web:menu-category-nav'], note: '菜單列過量加分類導覽' },
  'web:data-table': { axis: 'row', sweet: 12, soft: 18, hard: 24, escalateTo: ['web:drilldown-table', 'web:pagination'], note: '表格列過量改鑽取表/分頁' },
  'web:toast-stack': { axis: 'item', sweet: 2, soft: 3, hard: 4, escalateTo: ['web:message-list'], note: 'toast 堆疊過量改訊息清單' },
  'web:quote-wall': { axis: 'item', sweet: 3, soft: 4, hard: 6, escalateTo: ['web:article-list'], note: '引言牆過量改文章清單' },
};

// axis 對映（E4：mother 規則；樣本覆寫）
const AXIS_BY_MOTHER = { table: 'row', list: 'row', timeline: 'row', admin: 'row', nav: 'col', wall: 'cell' };
export function axisFor(d) {
  if (d.domain === 'scene') return 'cell';
  if (d.domain === 'node') {
    const head = String(d.id).split(/[.-]/)[0];
    return AXIS_BY_MOTHER[head] ?? 'item';
  }
  if (d.domain === 'web') return AXIS_BY_MOTHER[d.mother] ?? 'item';
  return 'item'; // fx instances
}

// escalateTo 對映（E4 語意判讀；目標全為 registry 真 id，validate 跨筆驗存在）
const WEB_ESCALATE_BY_MOTHER = {
  card: ['web:ledger-list'], catalog: ['web:ledger-list', 'web:data-table'],
  list: ['web:article-list'], table: ['web:drilldown-table', 'web:pagination'],
  media: ['web:gallery-grid'], wall: ['web:works-list'], nav: ['web:sidebar-nav'],
  form: ['web:form-steps'], input: ['web:form-steps'], checkout: ['web:order-summary-bar'],
  feedback: ['web:message-list'], overlay: ['web:drawer-sheet'], search: ['web:filter-sidebar'],
  progress: ['web:kpi-delta-card'], voucher: ['web:member-tiers'], loyalty: ['web:member-tiers'],
  widget: ['web:data-chart'], admin: ['web:data-table'], editor: ['web:settings-panel'],
  layout: ['web:article-body'], typography: ['web:article-body'], button: ['web:sticky-action-bar'],
};
const NODE_ESCALATE = {
  card: 'node:list', list: 'node:table', table: 'node:list', nav: 'node:drawer',
  form: 'node:input', input: 'node:form', button: 'node:nav', modal: 'node:drawer',
  drawer: 'node:modal', toast: 'node:list', search: 'node:list', progress: 'node:toast',
  picker: 'node:list', timeline: 'node:list', media: 'node:card', typography: 'node:list',
};
export function escalateFor(d, allDefs) {
  const sample = CAPACITY_SAMPLES[d.uid];
  if (sample) return { escalateTo: sample.escalateTo, note: sample.note };
  if (d.domain === 'web') {
    const targets = (WEB_ESCALATE_BY_MOTHER[d.mother] ?? ['web:article-list']).filter(t => t !== d.uid);
    return { escalateTo: targets.length ? targets : ['web:data-table'], note: `超過天花板改用 ${targets.join('／') || 'web:data-table'}（E4 語意判讀）` };
  }
  if (d.domain === 'fx') {
    // 同母內改弱效果（strength 較低）；無弱者改 reveal-up 基礎進場
    const weaker = (allDefs ?? []).filter(x => x.domain === 'fx' && x.mother === d.mother
      && x.uid !== d.uid && (x.strength ?? 2) < (d.strength ?? 2))
      .sort((a, b) => (a.strength ?? 2) - (b.strength ?? 2))[0];
    const target = weaker?.uid ?? (d.uid === 'fx:reveal-up' ? 'fx:tabular-swap' : 'fx:reveal-up');
    return { escalateTo: [target], note: '效果同區塊過量改弱效果（E4 語意判讀）' };
  }
  if (d.domain === 'scene') {
    const target = d.uid === 'scene:month-theme' ? 'scene:cover' : 'scene:month-theme';
    return { escalateTo: [target], note: '場景槽位過量改月份主題骨架（E4 語意判讀）' };
  }
  // node：子節點升母；母節點改同族
  const head = String(d.id).split(/[.-]/)[0];
  const isMother = d.id === head;
  const target = isMother ? (NODE_ESCALATE[head] ?? 'node:list') : `node:${head}`;
  return { escalateTo: [target === d.uid ? 'node:list' : target], note: isMother ? '母節點過量改同族母（E4 語意判讀）' : '子節點過量升母節點（E4 語意判讀）' };
}

// hard 主數字（沿現行容量欄；node 取值規則 E4）
export function hardFor(d, base) {
  const sample = CAPACITY_SAMPLES[d.uid];
  if (sample) return { hard: sample.hard, hardSource: 'RESEARCH 蒸餾樣本語意上限（E4）' };
  if (d.domain === 'web') return { hard: Math.max(1, base.maxItems ?? 12), hardSource: '現行 maxItems 沿用' };
  if (d.domain === 'fx') return { hard: Math.max(1, base.maxPerBlock ?? 4), hardSource: '現行 maxPerBlock 沿用（強≤1/弱≤4）' };
  if (d.domain === 'scene') return { hard: Math.max(1, base.maxSlots ?? 4), hardSource: '現行 maxSlots 沿用' };
  const gateMax = Math.max(0, ...(base.gateLimits ?? []).filter(x => x <= 24));
  const hard = Math.max(1, base.maxItems ?? 0, base.maxVariants ?? 0, gateMax);
  return { hard, hardSource: 'node 取值 max(maxItems,maxVariants,gates≤24)（E4 規則）' };
}

// 三段量測值（capacity-measured.mjs 逐件量測）；uid 缺量測才退回樣本/推導
export function tiersFor(hard, sample, uid) {
  const m = uid ? CAPACITY_MEASURED[uid] : null;
  if (m) return { sweet: Math.min(m.sweet, hard), soft: Math.min(Math.max(m.sweet, m.soft), hard) };
  if (sample) return { sweet: sample.sweet, soft: sample.soft };
  const sweet = Math.max(1, Math.ceil(hard * 0.5));
  const soft = Math.min(hard, Math.max(sweet, Math.ceil(hard * 0.75)));
  return { sweet, soft };
}

export const densityFor = d => CAPACITY_MEASURED[d.uid]?.density ?? ({
  axis: 'item', soft: 10, hard: 17, unit: '字/件', evidence: 'E4',
  note: '中文實測字寬推段落寬字數（字寬 E3、定義 E4）',
});

// 把三段欄補進既有 capacity（舊欄保留相容；maxItems 同步 hard）
export function enrichCapacity(d, base, allDefs) {
  const sample = CAPACITY_SAMPLES[d.uid];
  const { hard, hardSource } = hardFor(d, base);
  const { sweet, soft } = tiersFor(hard, sample, d.uid);
  const measuredCap = CAPACITY_MEASURED[d.uid];
  const fallback = escalateFor(d, allDefs);
  const escalateTo = measuredCap?.escalateTo ?? fallback.escalateTo;
  const note = measuredCap?.escalateNote ?? fallback.note;
  return {
    ...base,
    ...(d.domain === 'web' ? { maxItems: hard } : {}),
    axis: sample?.axis ?? axisFor(d),
    sweet, soft, hard, hardSource,
    tiersEvidence: measuredCap?.tiersEvidence ?? 'E4',
    tiersSource: measuredCap?.tiersSource ?? '量測缺席退回推導（E4）',
    escalateTo, escalateNote: note, escalateEvidence: measuredCap?.escalateEvidence ?? 'E4',
    density: densityFor(d),
    stressDoc: `stress/stress-wall.html#${d.uid}`,
    adapt: { mode: 'reflow', narrow: '手機 1 欄重排（現行規則）', evidence: 'E2' },
    // 樣本改值件（hard 與原 maxItems 不同）evidence 誠實降 E4，不冒充 gates 實查
    ...(sample && base.maxItems !== undefined && base.maxItems !== hard
      ? { evidence: 'E4', source: `${base.source}；hard 改採 RESEARCH 樣本語意上限 ${hard}（原 ${base.maxItems}，E4）` }
      : {}),
  };
}
