#!/usr/bin/env node
// 由 items/manifest.json 生成 aggregator（勿手改產物）：
// skeletons.mjs（SKELETONS/EFFECTS/TRIGGER_KINDS＋helpers re-export）
// 與 5 支子 aggregator。items 增刪後重跑本檔。
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(path.join(here, 'items/manifest.json'), 'utf8'));
const items = manifest.items;
const varOf = m => 'e_' + m.domain + '_' + m.id.replace(/[^A-Za-z0-9]/g, '_');
const imports = list => list.map(m => `import { entry as ${varOf(m)} } from './${m.file}';`).join('\n');
const entries = list => list.map(m => `  '${m.id}': ${varOf(m)},`).join('\n');
const bySource = s => items.filter(m => m.source === s);
const head = '// 生成檔（gen-aggregators.mjs 由 items/manifest.json 生成，勿手改）\n';

const SUBS = [
  ['skeletons-common.mjs', 'COMMON_SKELETONS', 'common'],
  ['skeletons-commerce.mjs', 'COMMERCE_SKELETONS', 'commerce'],
  ['skeletons-calibration52.mjs', 'CALIBRATION52_SKELETONS', 'calibration52'],
  ['skeletons-extract.mjs', 'EXTRACT_SKELETONS', 'extract'],
  ['effects-calibration-c.mjs', 'CALIBRATION_C_EFFECTS', 'effects-c'],
];
for (const [file, name, source] of SUBS) {
  const list = bySource(source);
  writeFileSync(path.join(here, file),
    head + imports(list) + `\nexport const ${name} = {\n` + entries(list) + '\n};\n');
  console.log(file, list.length);
}

const web = items.filter(m => m.domain === 'web');
const fx = items.filter(m => m.domain === 'fx');
writeFileSync(path.join(here, 'skeletons.mjs'),
  head
  + "export { esc, money, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from './helpers-main.mjs';\n"
  + imports(items) + '\n'
  + 'export const SKELETONS = {\n' + entries(web) + '\n};\n'
  + 'export const EFFECTS = {\n' + entries(fx) + '\n};\n'
  + "export const TRIGGER_KINDS = ['scroll-into-view', 'scroll-scrub', 'pointerdown', 'total-change', 'submit-success', 'hover', 'load'];\n");
console.log('skeletons.mjs web', web.length, 'fx', fx.length);
