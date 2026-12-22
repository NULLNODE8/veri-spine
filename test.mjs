#!/usr/bin/env node
// VERI 白模型對帳測試：計數／七率 582/582／母 74／門禁／alias
// 2026-12-22 容量三段重寫：sweet/soft/hard＋axis＋escalateTo＋density＋stressDoc
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { DEFINITIONS, DEFINITION_STATS, MOTHER_DEFS, PREPARED_DEFS, definitionByKey } from './definitions.mjs';
import { validateDefinitions, validateDefinition, validateUsage, validateUsageDetailed, BAD_EXAMPLES, GOOD_EXAMPLE, PROJECT_PREFIXES, TOKEN_KEYS, CAPACITY_AXES } from './contract.mjs';
import { CAPACITY_SAMPLES } from './capacity.mjs';
import { ALIAS_368, REWRITE_142 } from './web/clean-rewrite.mjs';
import { ITEM_MANIFEST, bundleSources } from './render/bundle.mjs';
import { SKELETONS, EFFECTS } from './render/skeletons.mjs';
import { RENDER_REFINED, TOKEN_MAP, CAPACITY_CHECKS, GRAPHIC_SLOTS, ICON_DEDUP, RESEARCH_UNMAPPED, CALIBRATION_EXTRA_STATS, whiteMoreByKey } from './calibration-white-more.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (cond, name) => { cond ? pass++ : fail++; console.log(cond ? '  ✓' : '  ✗', name); };

ok(DEFINITION_STATS.webSkeletons === 183, `網站骨架 183（實 ${DEFINITION_STATS.webSkeletons}）`);
ok(DEFINITION_STATS.effects === 185, `效果 185（實 ${DEFINITION_STATS.effects}）`);
ok(DEFINITION_STATS.nodes === 195, `nodes 195（實 ${DEFINITION_STATS.nodes}）`);
ok(DEFINITION_STATS.sceneSkeletons === 19, `場景骨架 19（實 ${DEFINITION_STATS.sceneSkeletons}）`);
ok(DEFINITION_STATS.unmountedWeb === 0 && DEFINITION_STATS.unmountedFx === 0, 'v8 母歸屬未掛 0');
const uids = DEFINITIONS.map(d => d.uid);
ok(new Set(uids).size === uids.length, `uid 重複 0（${uids.length} 筆）`);
const hasFn = v => typeof v === 'function' || (v && typeof v === 'object' && Object.values(v).some(hasFn));
ok(!DEFINITIONS.some(hasFn), '純定義含函數 0 件');
ok(!/"css":/.test(JSON.stringify(DEFINITIONS)), '純定義不含 css 欄');
// 白模型七率終態
for (const [k, v] of Object.entries(DEFINITION_STATS.coverage))
  ok(v.n === 582 && v.total === 582, `${k} 582/582（實 ${v.n}/${v.total}）`);
ok(MOTHER_DEFS.length === 74 && DEFINITION_STATS.mothersWithDataFields === 74, `母節點 dataFields 74/74（實 ${DEFINITION_STATS.mothersWithDataFields}/${MOTHER_DEFS.length}）`);
ok(DEFINITIONS.every(d => d.tokens.every(t => TOKEN_KEYS.includes(t))), `token 引用 ⊆ ${TOKEN_KEYS.length} 鍵 100%`);
ok(DEFINITION_STATS.nonE4 / 582 >= 0.5, `非 E4 ${DEFINITION_STATS.nonE4}/582 ≥50%`);
ok(DEFINITIONS.every(d => d.evidence.level !== 'E4' || d.evidence.source), 'E4 逐項有來源標記');
const v = validateDefinitions(DEFINITIONS);
ok(v.ok, `合約 v2.3 驗證 582 筆錯誤 0（實 ${v.errors.length}）`);
ok(BAD_EXAMPLES.length >= 24 && BAD_EXAMPLES.every(b => validateDefinition(b.def).length > 0),
  `壞範例 ${BAD_EXAMPLES.length} 類全擋（${BAD_EXAMPLES.map(b => b.category).join('／')}）`);
ok(validateDefinition(GOOD_EXAMPLE).length === 0, '好範例 exit 通');
ok(validateUsage(DEFINITIONS[0], { items: 99999 }).length > 0, '容量超量擋');
ok(validateUsage(DEFINITIONS[0], { items: 1 }).length === 0, '容量內不擋');
ok(DEFINITIONS.every(d => d.renderRef), 'renderRef 582/582');
const defFiles = ['definitions.mjs', 'contract.mjs', 'white-model.mjs', 'capacity.mjs',
  ...['button', 'card', 'drawer', 'input', 'list', 'media', 'modal', 'nav', 'picker', 'progress', 'search', 'table', 'timeline', 'toast', 'typography'].map(x => `web/${x}-node.mjs`)];
const defSrc = defFiles.map(f => readFileSync(path.join(here, f), 'utf8')).join('\n');
ok(!/export function render|_CSS = `|css:\s*['`]/.test(defSrc), '定義檔 render/css 實作 0');
ok(!/#[0-9a-fA-F]{6}\b/.test(defSrc), '定義檔 hex 0');
ok(existsSync(path.join(here, 'web/registry.mjs')) && existsSync(path.join(here, 'scene/skeleton-lib.mjs')), '定義正本在共用層');
// 污染重寫保留
const b3 = DEFINITION_STATS.batch3;
ok(b3.rewritten === 142 && b3.split === 93 && b3.decouple === 49, `污染重寫 142=93+49（實 ${b3.rewritten}=${b3.split}+${b3.decouple}）`);
ok(b3.splitWithComposes === 93, `必拆 composes ≥2 母 93/93（實 ${b3.splitWithComposes}）`);
ok(!DEFINITIONS.filter(d => d.rewritten).some(d => PROJECT_PREFIXES.some(p => d.id.startsWith(p))), '重寫件主 id 專案前綴 0');
const canon = DEFINITIONS.filter(d => d.canonicalId).map(d => d.canonicalId);
ok(canon.length === 368 && new Set(canon).size === 368, `canonicalId 368 重複 0（實 ${canon.length}）`);
ok(REWRITE_142.length === 142 && Object.keys(ALIAS_368).length === 368, 'clean-rewrite 142／alias 368');
let aliasOk = 0;
for (const [legacyUid, canonicalId] of Object.entries(ALIAS_368)) {
  const a = definitionByKey(legacyUid); const b = definitionByKey(canonicalId);
  const da = Array.isArray(a) ? a[0] : a; const db = Array.isArray(b) ? b[0] : b;
  if (da && db && da.uid === db.uid && da.canonicalId === canonicalId) aliasOk++;
}
ok(aliasOk === 368, `alias 舊 id＋canonicalId 全通 368/368（實 ${aliasOk}）`);
// CLI 抽查 ≥12 件調得到（四域各 3）
const samples = ['web:hero-giant-type', 'web:shop-grid', 'commerce-last5-verify',
  'fx:reveal-up', 'fx:tabular-swap', 'fx-qte.combat.boss-smite',
  'node:card', 'node:list', 'node:button', 'scene:cover', 'scene:month-theme', 'scene:outro'];
ok(samples.every(k => { const h = definitionByKey(k); return h && (!Array.isArray(h) || h.length); }),
  `CLI 抽查 ${samples.length} 件調得到`);
// render 逐件拆分＋證據/容量複量（2026-12-22 繼續白模型化）
ok(ITEM_MANIFEST.total === 368 && DEFINITION_STATS.renderItems === 368, `render items 368（實 ${ITEM_MANIFEST.total}）`);
ok(ITEM_MANIFEST.items.every(m => existsSync(path.join(here, 'render', m.file))), 'render item 檔 368/368 存在');
ok(Object.keys(SKELETONS).length === 183 && Object.keys(EFFECTS).length === 185, 'aggregator web 183／fx 185');
ok(DEFINITION_STATS.splitRenderParts === 93, `必拆 renderParts ≥2 母 93/93（實 ${DEFINITION_STATS.splitRenderParts}）`);
ok(DEFINITIONS.every(d => d.evidence.scope), 'evidence scope 582/582 明標');
ok(DEFINITIONS.filter(d => d.evidence.scope === 'structure-render-measured').length === 135,
  'E4 135 結構量測補證據 135/135');
ok(DEFINITION_STATS.capacityMeasured === 378, `capacity 複量 web+node 378/378（實 ${DEFINITION_STATS.capacityMeasured}）`);
// capacity E4 159→160：toast-stack hard 改採 RESEARCH 樣本 4（原類別預設 12），evidence 誠實降 E4
ok(DEFINITION_STATS.capacityE4 === 160, `capacity E4 159→160（實 ${DEFINITION_STATS.capacityE4}）`);
ok(bundleSources().length === 6, 'bundle 重組舊 6 檔源文');
// 容量三段重寫（2026-12-22 18:35）
ok(DEFINITION_STATS.capacityTiers === 582, `三段 sweet≤soft≤hard 582/582（實 ${DEFINITION_STATS.capacityTiers}）`);
ok(DEFINITION_STATS.capacityAxis === 582 && DEFINITIONS.every(d => CAPACITY_AXES.includes(d.capacity.axis)), 'axis 五值 582/582');
ok(DEFINITION_STATS.capacityEscalate === 582, `escalateTo 真 id 非自己 582/582（實 ${DEFINITION_STATS.capacityEscalate}）`);
ok(DEFINITION_STATS.capacityDensity === 582, `density soft≤hard 582/582（實 ${DEFINITION_STATS.capacityDensity}）`);
ok(DEFINITION_STATS.capacityStressDoc === 582, `stressDoc 路徑 582/582（實 ${DEFINITION_STATS.capacityStressDoc}）`);
ok(DEFINITIONS.every(d => d.capacity.adapt?.mode === 'reflow'), 'adapt reflow 582/582');
ok(Object.entries(CAPACITY_SAMPLES).every(([uid, s]) => {
  const c = DEFINITIONS.find(d => d.uid === uid)?.capacity;
  return c && c.axis === s.axis && c.hard === s.hard && c.maxItems === s.hard;
}), 'RESEARCH 樣本 12 件 axis/hard 沿用（sweet/soft 改量測值）');
// 容量逐件量測（2026-12-22 18:43）
ok(DEFINITION_STATS.capacityTiersE3 === 183, `web 三段渲染量測 E3 183/183（實 ${DEFINITION_STATS.capacityTiersE3}）`);
ok(DEFINITION_STATS.capacityDensityE3 === 183, `density 中文複量 E3 183/183（實 ${DEFINITION_STATS.capacityDensityE3}）`);
ok(DEFINITION_STATS.capacityDerivationLeft === 0, '推導比例殘留 0 筆');
ok(DEFINITIONS.filter(d => d.domain === 'web').every(d => d.capacity.tiersSource.includes('渲染量測')), 'web tiersSource 逐件量測來源齊');
ok(DEFINITIONS.every(d => !(d.capacity.density.soft === 15 && d.capacity.density.hard === 24)), 'density 英文範例 15/24 殘留 0');
ok(DEFINITIONS.filter(d => d.domain !== 'fx').every(d => d.capacity.escalateTo.every(t => {
  const target = DEFINITIONS.find(x => x.uid === t);
  return target && (target.capacity.hard > d.capacity.hard || d.capacity.escalateNote.includes('已達同域最大容量') || target.capacity.hard === Math.max(...DEFINITIONS.filter(x => x.domain === d.domain).map(x => x.capacity.hard)));
})), 'escalateTo 目標容量校準（大於來源或已達同域最大）');
const shop = DEFINITIONS.find(d => d.uid === 'web:shop-grid');
const softDemo = validateUsageDetailed(shop, { items: shop.capacity.soft + 1 });
ok(softDemo.warnings.length === 1 && softDemo.errors.length === 0 && softDemo.warnings[0].includes('web:ledger-list'),
  `soft 警告不擋＋指名 escalateTo（${softDemo.warnings[0]}）`);
const hardDemo = validateUsageDetailed(shop, { items: shop.capacity.hard + 1 });
ok(hardDemo.errors.length === 1 && hardDemo.errors[0].includes('web:ledger-list'),
  `hard 硬擋＋指名 escalateTo（${hardDemo.errors[0]}）`);
ok(validateUsageDetailed(shop, { items: shop.capacity.sweet }).warnings.length === 0, 'sweet 內無警告');
const densityDemo = validateUsageDetailed(shop, { density: 99 });
ok(densityDemo.errors.length === 1, 'density 超天花板擋');
const stressWall = readFileSync(path.join(here, 'stress/stress-wall.html'), 'utf8');
ok((stressWall.match(/class="stress"/g) || []).length === 662, 'stress 牆錨點 662/662（582＋實作 80）');
ok([...DEFINITIONS, ...PREPARED_DEFS].every(d => stressWall.includes(`id="${d.uid}"`)), 'stress 牆逐件錨點齊');
// Calibration 第二包五單校準註冊（2026-12-22）
ok(RENDER_REFINED.length === 145 && TOKEN_MAP.length === 62 && CAPACITY_CHECKS.length === 32 && GRAPHIC_SLOTS.length === 159 && ICON_DEDUP.length === 50,
  '第二包五單 145/62/32/159/50');
ok(CALIBRATION_EXTRA_STATS.total === 448 && CALIBRATION_EXTRA_STATS.calibratedNonE4 === 221 && CALIBRATION_EXTRA_STATS.downgradedE4 === 145,
  '第二包證據校準非 E4 221/448、A 降級 145');
ok(RENDER_REFINED.every(x => x.evidence.level === 'E4' && x.evidence.claimedLevel === 'E3'), 'A 證據校準 E4 全標');
ok(CAPACITY_CHECKS.every(x => x.url === '查不到' && x.evidence === 'E4') && RESEARCH_UNMAPPED.length === 10, 'C 查不到 32／RESEARCH 未對映 10');
ok(whiteMoreByKey('token:inputHeight')?.usedCount === 87 && whiteMoreByKey('graphic:ui-icon-home')?.graphicSlot === 'graphic.ui-icon.ui-icon-home'
  && whiteMoreByKey('icon:ui-icon-home')?.keepId === 'ui-icon-home', '第二包 CLI lookup 抽查通');
// 空缺母全實作（2026-12-22 18:54 使用者定）
ok(PREPARED_DEFS.length === 80 && DEFINITION_STATS.preparedImplemented === 80 && DEFINITION_STATS.totalImplemented === 662,
  `空缺母實作 80/80 總實作 662（實 ${PREPARED_DEFS.length}/${DEFINITION_STATS.totalImplemented}）`);
ok(DEFINITION_STATS.preparedMothers === 24 && PREPARED_DEFS.filter(d => d.domain === 'web').length === 50
  && PREPARED_DEFS.filter(d => d.domain === 'fx').length === 30, '母 24＋藍圖 56（web 50／fx 30）');
ok(MOTHER_DEFS.every(m => !m.reserved), '母節點空缺預留 0（74/74 已實裝）');
ok(PREPARED_DEFS.every(d => d.status === 'implemented' && existsSync(path.join(here, d.renderRef.split('#')[0]))),
  'render 逐件檔 80/80 存在');
{
  const hashes = new Set(PREPARED_DEFS.map(d => createHash('sha256')
    .update(readFileSync(path.join(here, d.renderRef.split('#')[0]))).digest('hex')));
  ok(hashes.size === 80, `render 檔 distinct 80/80（實 ${hashes.size}）`);
}
const combined = validateDefinitions([...DEFINITIONS, ...PREPARED_DEFS]);
ok(combined.ok && combined.total === 662, `合約驗證 662 筆錯誤 0（實 ${combined.errors.length}）`);
ok(PREPARED_DEFS.every(d => d.evidence.level === 'E4' && d.capacity.measured.evidence === 'E3'),
  '80 件證據 E4 誠實標、結構量測 E3 不灌水');
ok(DEFINITION_STATS.nonE4 === 554, '582 非 E4 維持 554 不灌水');
// Node 正規寫法門禁（2026-12-22 21:01 使用者定「以後都只能這麼寫」）：
// 引用一律 nodeRef uid（node:<母id>／fx:<特效id>／node:recipe-<id>／node:formula-<id>），查不到擋下。
{
  const { FXLIB_FX_NODES, FXLIB_RECIPE_NODES } = await import('./fxlib-nodes.mjs');
  const { RECIPES_RECIPES } = await import('./recipes-recipes.mjs');
  const { FORMULA_NODES } = await import('./formula-nodes.mjs');
  const { FX81_NODES } = await import('./fx81-nodes.mjs');
  const registered = new Set();
  for (const d of [...DEFINITIONS, ...PREPARED_DEFS]) if (d.uid) registered.add(d.uid);
  for (const m of MOTHER_DEFS) { if (m.uid) registered.add(m.uid); if (m.id) registered.add('node:' + m.id); }
  for (const n of [...FXLIB_FX_NODES, ...FXLIB_RECIPE_NODES, ...FORMULA_NODES, ...FX81_NODES])
    if (n.uid) registered.add(n.uid);
  const refOk = r => /^(node|fx):[a-z0-9-]+$/.test(r || '') && registered.has(r);
  const steps = [...FXLIB_RECIPE_NODES, ...RECIPES_RECIPES].flatMap(r => r.steps || []);
  const dangling = steps.filter(s => !refOk(s.nodeRef));
  ok(steps.length === 1547 && dangling.length === 0,
    `nodeRef 正規引用 ${steps.length - dangling.length}/${steps.length} 全解析（配方 1308＋RECIPES 239，懸空 ${dangling.length}）`);
  ok(!refOk('fx:no-such-node') && !refOk('specular-beam') && !refOk('fx-entrance'),
    'nodeRef 門禁擋懸空／裸 id／母 id 混寫');
  ok(FXLIB_RECIPE_NODES.filter(r => r.delta === null).length === 61
    && FXLIB_RECIPE_NODES.every(r => r.rhythmFormula),
    '配方 61 基底正本、236 張節奏全套公式');
}
console.log(`\n結果：${pass} 通過 / ${fail} 失敗`);
process.exit(fail ? 1 : 0);
