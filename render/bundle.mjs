// VERI render bundle 重組（2026-12-22 繼續白模型化）
// items/ 368 件逐件模組為正本；本檔由 items＋helpers 重組舊 6 檔源文，
// 供 web builder build-editor 內嵌（strip 後與拆分前逐字相同，golden diff 0）。
// Node only（讀檔），瀏覽器 runtime 走 aggregator import items。
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const ITEM_MANIFEST = JSON.parse(readFileSync(path.join(here, 'items/manifest.json'), 'utf8'));
const read = f => readFileSync(path.join(here, f), 'utf8');
const helpers = f => read(f).replace(/\/\/ @bundle-exclude-begin[\s\S]*?\/\/ @bundle-exclude-end\n/, '');
const slice = (file, begin, end) => {
  const src = read(file);
  const a = src.indexOf(begin), b = src.indexOf(end);
  if (a < 0 || b < 0) throw new Error(`${file} 缺 marker ${begin}`);
  return src.slice(a + begin.length, b);
};
const itemsOf = source => ITEM_MANIFEST.items.filter(m => m.source === source);
const objectBody = (source, trailing = true) => {
  const body = itemsOf(source)
    .map(m => `  '${m.id}': ${slice(m.file, '/*ENTRY-BEGIN*/', '/*ENTRY-END*/')},\n`).join('');
  return trailing ? body : body.replace(/,\n$/, '\n');
};
const rowsBody = source => itemsOf(source)
  .map(m => slice(m.file, '/*ROW-BEGIN*/', '/*ROW-END*/')).join(',');

const G52_TAIL = `export const CALIBRATION52_SKELETONS = Object.fromEntries(G52_DATA.map(([id, label, states, defaults]) => [id, {
  label, slots: Object.keys(defaults), defaults,
  render: (s, x) => '<section class="sec g52-root" id="' + s.id + '" data-component="' + id + '" data-state="' + escG(states[0]) + '">'
    + '<div class="g52-head"><h2>' + escG(label) + '</h2><span class="g52-tag" data-g52-state>' + escG(states[0]) + '</span></div>'
    + Object.entries(x).filter(([k]) => !/^(activeId|caseId)$/.test(k)).map(([k, v]) => rowG(k === 'note' ? '說明' : k, v)).join('')
    + '<div class="g52-actions"><button type="button" class="g52-btn" data-g52-cycle data-states="' + escG(states.join('|')) + '">切換狀態</button>'
    + '<span class="g52-status" data-g52-status aria-live="polite"></span></div></section>'
}]));
`;
const FXC_TAIL = `export const CALIBRATION_C_EFFECTS=Object.fromEntries(T.map(([id,label,kind,cat])=>[id,{kind,label,source:'fxliba:'+cat+' C類轉譯053-063',css:'.fx-'+id+'{transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)} @media(prefers-reduced-motion:reduce){.fx-'+id+'{transition:none}}'}]));
`;

// 回傳舊 6 檔順序源文（editor 內嵌順序：common/commerce/calibration52/extract/effects-c/main）
export function bundleSources() {
  return [
    helpers('helpers-common.mjs') + 'export const COMMON_SKELETONS = {\n' + objectBody('common', false) + '};\n',
    helpers('helpers-commerce.mjs') + 'export const COMMERCE_SKELETONS = {\n' + objectBody('commerce', false) + '};\n',
    helpers('helpers-calibration52.mjs') + 'const G52_DATA = [' + rowsBody('calibration52') + '];\n' + G52_TAIL,
    helpers('helpers-extract.mjs') + 'export const EXTRACT_SKELETONS = {\n' + objectBody('extract', false) + '};\n',
    'const T=[' + rowsBody('effects-c') + '];\n' + FXC_TAIL,
    helpers('helpers-main.mjs')
      + 'export const SKELETONS = {\n' + objectBody('main-web')
      + '  ...COMMON_SKELETONS,\n  ...COMMERCE_SKELETONS,\n  ...CALIBRATION52_SKELETONS,\n  ...EXTRACT_SKELETONS\n};\n'
      + 'export const EFFECTS = {\n' + objectBody('main-fx').replace(/,\n$/, '\n')
      + ',...CALIBRATION_C_EFFECTS};\n'
      + "export const TRIGGER_KINDS = ['scroll-into-view', 'scroll-scrub', 'pointerdown', 'total-change', 'submit-success', 'hover', 'load'];\n",
  ];
}
