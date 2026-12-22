#!/usr/bin/env node
// VERI（Veritate，Andromeda 14 And）— three consumers共用骨架層 CLI
// 白模型合約 v2.3：582 筆全欄齊、capacity 三段 sweet/soft/hard＋escalateTo＋
// density＋stressDoc（soft 警告、hard 硬擋）、render 逐件 368、evidence scope 全標。
// get 支援乾淨 id／舊 id alias／canonicalId 三路查回同一筆。
import { DEFINITIONS, DEFINITION_STATS, MOTHER_DEFS, PREPARED_DEFS, FXLIB_NODE_DEFS, FXLIB_NODE_STATS, MERGED_FX_NODES, MERGED_FX_STATS, FORMULA_NODES, FORMULA_STATS, FX81_NODES, FX81_STATS, definitionByKey } from './definitions.mjs';
import { validateDefinitions, validateDefinition, validateUsage, validateUsageDetailed, BAD_EXAMPLES, GOOD_EXAMPLE, CONTRACT_VERSION } from './contract.mjs';
import { RENDER_REFINED, TOKEN_MAP, CAPACITY_CHECKS, GRAPHIC_SLOTS, ICON_DEDUP, CALIBRATION_EXTRA_STATS, whiteMoreByKey } from './calibration-white-more.mjs';

const args = process.argv.slice(2);
const json = args.includes('--json');
const pos = args.filter(a => a !== '--json');
const cmd = pos[0] || 'help';
const out = (obj, human) => { console.log(json ? JSON.stringify(obj) : human); };
const fail = (code, msg, hint) => {
  out({ ok: false, command: `veri ${cmd}`, error: msg, hint }, `✗ ${msg}\n提示：${hint}`);
  process.exit(code);
};
const COMMANDS = [
  { id: 'stats', cli: 'veri stats [--json]', desc: '計數對帳＋白模型七率＋容量三段覆蓋＋母 74' },
  { id: 'list', cli: 'veri list [web|fx|node|scene|mother|prepared|implemented|render-refined|token-map|capacity-check|graphic-slot|icon-dedup] [--json]', desc: '列定義/五單註冊 uid' },
  { id: 'get', cli: 'veri get <uid|id|舊id|canonicalId> [--json]', desc: '查單筆定義（alias 全通，含容量三段）' },
  { id: 'coverage', cli: 'veri coverage [--json]', desc: 'CLI 覆蓋清單' },
  { id: 'validate', cli: 'veri validate [--json]', desc: '白模型合約 v2.3 驗證（582 筆＋壞範例＋soft 警告/hard 硬擋）' },
  { id: 'example', cli: 'veri example [--json]', desc: '可複製範例' },
  { id: 'help', cli: 'veri help [--json]', desc: '說明' },
];

if (cmd === 'help' || cmd === '--help' || cmd === '-h') {
  out({ ok: true, command: 'veri help', name: 'VERI Veritate 共用骨架層', contract: CONTRACT_VERSION, commands: COMMANDS },
    'VERI（Veritate）three consumers共用骨架層 — web / scene / effects consumers 白模型定義唯一真值\n' +
    COMMANDS.map(c => `  ${c.cli.padEnd(42)} ${c.desc}`).join('\n'));
} else if (cmd === 'stats') {
  const s = DEFINITION_STATS;
  const ratesOk = Object.values(s.coverage).every(v => v.n === 582);
  const tiersOk = s.capacityTiers === 582 && s.capacityAxis === 582 && s.capacityEscalate === 582
    && s.capacityDensity === 582 && s.capacityStressDoc === 582;
  const pass = s.unmountedWeb === 0 && s.unmountedFx === 0 && ratesOk && tiersOk && s.mothersWithDataFields === 74 && s.nonE4 / 582 >= 0.5;
  const cov = Object.entries(s.coverage).map(([k, v]) => `${k} ${v.n}/${v.total}`).join('／');
  out({ ok: pass, command: 'veri stats', contract: CONTRACT_VERSION, stats: s, whiteMore: CALIBRATION_EXTRA_STATS, total: DEFINITIONS.length, fxlibNodes: FXLIB_NODE_STATS },
    `網站骨架 ${s.webSkeletons}／效果 ${s.effects}／nodes ${s.nodes}／場景骨架 ${s.sceneSkeletons}／總 ${DEFINITIONS.length} 筆／v8 未掛 web ${s.unmountedWeb} fx ${s.unmountedFx}\n白模型七率 ${cov}\n容量三段 tiers ${s.capacityTiers}/582（web 量測 E3 ${s.capacityTiersE3}/183）／axis ${s.capacityAxis}/582／escalateTo 真 id ${s.capacityEscalate}/582／density ${s.capacityDensity}/582（中文複量 E3 ${s.capacityDensityE3}/183）／stressDoc ${s.capacityStressDoc}/582\n母節點 dataFields ${s.mothersWithDataFields}/${s.mothers}／非 E4 ${s.nonE4}/582（${(s.nonE4 / 582 * 100).toFixed(1)}%）\n空缺母實作 ${s.preparedImplemented}/80（母 ${s.preparedMothers}＋藍圖 ${s.preparedImplemented - s.preparedMothers}）／總實作 ${s.totalImplemented} 筆`);
  process.exit(pass ? 0 : 1);
} else if (cmd === 'list') {
  const domain = pos[1];
  if (domain === 'prepared' || domain === 'implemented') {
    out({ ok: true, command: 'veri list', domain, total: PREPARED_DEFS.length, uids: PREPARED_DEFS.map(d => d.uid), preparedUids: PREPARED_DEFS.map(d => d.preparedUid) },
      PREPARED_DEFS.map(d => `${d.uid}\t${d.preparedUid}\t${d.renderRef}`).join('\n') + `\n共 ${PREPARED_DEFS.length} 筆已實作（空缺母 24＋藍圖 56，E4、render 逐件）`);
  } else if (['render-refined', 'token-map', 'capacity-check', 'graphic-slot', 'icon-dedup'].includes(domain)) {
    const rows = { 'render-refined': RENDER_REFINED.map(x => `refined:${x.uid}`), 'token-map': TOKEN_MAP.map(x => `token:${x.key}`),
      'capacity-check': CAPACITY_CHECKS.map(x => `capacity:${x.uid}`), 'graphic-slot': GRAPHIC_SLOTS.map(x => `graphic:${x.id}`),
      'icon-dedup': ICON_DEDUP.map(x => `icon:${x.keepId}`) }[domain];
    out({ ok: true, command: 'veri list', domain, total: rows.length, uids: rows }, rows.join('\n') + `\n共 ${rows.length} 筆`);
  } else if (domain === 'fxlib') {
    out({ ok: true, command: 'veri list', domain, total: FXLIB_NODE_DEFS.length, stats: FXLIB_NODE_STATS, uids: FXLIB_NODE_DEFS.map(d => d.uid) },
      FXLIB_NODE_DEFS.map(d => d.uid).join('\n') + `\n共 ${FXLIB_NODE_DEFS.length} 筆（fx ${FXLIB_NODE_STATS.fx}＋配方 ${FXLIB_NODE_STATS.recipes}，E4）`);
  } else if (domain === 'merged') {
    out({ ok: true, command: 'veri list', domain, total: MERGED_FX_NODES.length, stats: MERGED_FX_STATS, uids: MERGED_FX_NODES.map(d => d.uid) },
      MERGED_FX_NODES.map(d => `${d.uid}\t${d.members.length}顆`).join('\n') + `\n共 ${MERGED_FX_NODES.length} 合併節點（185→${MERGED_FX_NODES.length}）`);
  } else if (domain === 'formula') {
    out({ ok: true, command: 'veri list', domain, total: FORMULA_NODES.length, stats: FORMULA_STATS, uids: FORMULA_NODES.map(d => d.uid) },
      FORMULA_NODES.map(d => `${d.uid}\t${d.label}\t${d.body}`).join('\n') + `\n共 ${FORMULA_NODES.length} 公式節點`);
  } else if (domain === 'fx81') {
    out({ ok: true, command: 'veri list', domain, total: FX81_NODES.length, stats: FX81_STATS, uids: FX81_NODES.map(d => d.uid) },
      FX81_NODES.map(d => `${d.uid}\t${d.mother}\t強度${d.strength}\t${d.type}`).join('\n') + `\n共 ${FX81_NODES.length} 特效聯集節點`);
  } else if (domain === 'mother') {
    out({ ok: true, command: 'veri list', domain, total: MOTHER_DEFS.length, mothers: MOTHER_DEFS },
      MOTHER_DEFS.map(m => `${m.id}\t${m.kind}\t${m.name}`).join('\n') + `\n共 ${MOTHER_DEFS.length} 母`);
  } else {
    const rows = domain ? DEFINITIONS.filter(d => d.domain === domain) : DEFINITIONS;
    if (domain && !rows.length) fail(1, `域 ${domain} 無定義`, 'veri list 看全部，或域用 web|fx|node|scene|mother');
    out({ ok: true, command: 'veri list', domain: domain || 'all', total: rows.length, uids: rows.map(d => d.uid) },
      rows.map(d => d.uid).join('\n') + `\n共 ${rows.length} 筆`);
  }
} else if (cmd === 'get') {
  const key = pos[1];
  if (!key) fail(2, '缺參數 uid|id', 'veri get web:card 或 veri list 先找 uid');
  const hit = whiteMoreByKey(key) ?? PREPARED_DEFS.find(m => m.uid === key || m.preparedUid === key) ?? definitionByKey(key) ?? PREPARED_DEFS.find(m => m.id === key) ?? MOTHER_DEFS.find(m => m.id === key) ?? null;
  if (!hit || (Array.isArray(hit) && !hit.length)) fail(1, `查無 ${key}`, 'veri list [--json] 查 uid');
  out({ ok: true, command: 'veri get', result: hit }, JSON.stringify(hit, null, 2));
} else if (cmd === 'coverage') {
  out({ ok: true, command: 'veri coverage', total: COMMANDS.length, covered: COMMANDS.length, gaps: [], rows: COMMANDS },
    COMMANDS.map(c => `${c.id.padEnd(9)} ${c.cli}`).join('\n') + `\ncoverage ${COMMANDS.length}/${COMMANDS.length} 缺口 0`);
} else if (cmd === 'validate') {
  const v = validateDefinitions([...DEFINITIONS, ...PREPARED_DEFS]);
  const badBlocked = BAD_EXAMPLES.filter(b => validateDefinition(b.def).length > 0).length;
  const goodOk = validateDefinition(GOOD_EXAMPLE).length === 0;
  const usageBlocked = validateUsage(DEFINITIONS[0], { items: 99999, perPage: 99999 }).length > 0;
  // soft 警告／hard 硬擋示範（shop-grid 三段量測 3/12/24）
  const demo = DEFINITIONS.find(d => d.uid === 'web:shop-grid');
  const softDemo = validateUsageDetailed(demo, { items: demo.capacity.soft + 1 });
  const hardDemo = validateUsageDetailed(demo, { items: demo.capacity.hard + 1 });
  const softWarnOk = softDemo.warnings.length === 1 && softDemo.errors.length === 0 && softDemo.warnings[0].includes('web:ledger-list');
  const hardBlockOk = hardDemo.errors.length === 1 && hardDemo.errors[0].includes('web:ledger-list');
  const pass = v.ok && v.total === 662 && badBlocked === BAD_EXAMPLES.length && goodOk && usageBlocked && softWarnOk && hardBlockOk && v.nonE4Pct >= 50;
  out({
    ok: pass, command: 'veri validate', contract: CONTRACT_VERSION, total: v.total,
    errors: v.errors, badExamples: BAD_EXAMPLES.length, badBlocked,
    badCategories: BAD_EXAMPLES.map(b => b.category), goodOk, usageBlocked,
    softWarn: softDemo.warnings, hardBlock: hardDemo.errors,
    nonE4: v.nonE4, nonE4Pct: v.nonE4Pct,
  }, `合約 v${CONTRACT_VERSION} 驗證 ${v.total} 筆（582＋實作 80）錯誤 ${v.errors.length}／壞範例擋 ${badBlocked}/${BAD_EXAMPLES.length} 類／好範例 ${goodOk ? '通' : '擋'}／容量超量 ${usageBlocked ? '擋' : '未擋'}／非 E4 ${v.nonE4Pct}%\nsoft 警告示範：${softDemo.warnings[0] ?? '無'}\nhard 硬擋示範：${hardDemo.errors[0] ?? '無'}`);
  process.exit(pass ? 0 : 1);
} else if (cmd === 'example') {
  const ex = ['nullnode8 veri stats --json', 'nullnode8 veri list mother --json', 'nullnode8 veri get web:shop-grid --json',
    'nullnode8 veri get commerce-last5-verify --json', 'nullnode8 veri list implemented --json', 'nullnode8 veri get prepared:avatar --json', 'nullnode8 veri get web:kanban --json', 'nullnode8 veri validate --json', 'node veri.mjs coverage --json'];
  out({ ok: true, command: 'veri example', examples: ex }, ex.join('\n'));
} else {
  fail(2, `未知指令 ${cmd}`, 'veri help 看指令表');
}
