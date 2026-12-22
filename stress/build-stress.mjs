#!/usr/bin/env node
// VERI stressDoc 天花板牆生成器（2026-12-22 容量三段重寫）
// 662 件逐節（582 正本＋空缺母實作 80）：hard 件數佔位磚渲染樣本，錨點 id=uid，capacity.stressDoc 指此牆。
// 佔位磚非逐件真渲染精修（誠實標）；證明天花板件數看過、不是只寫數字。
// 用法：node stress/build-stress.mjs（由定義生成，勿手改 stress-wall.html）
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFINITIONS, PREPARED_DEFS } from '../definitions.mjs';
const ALL_DEFS = [...DEFINITIONS, ...PREPARED_DEFS];

const here = path.dirname(fileURLToPath(import.meta.url));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sections = ALL_DEFS.map(d => {
  const c = d.capacity;
  return `<section class="stress" id="${esc(d.uid)}" data-hard="${c.hard}" data-soft="${c.soft}" data-sweet="${c.sweet}">
<h2>${esc(d.uid)} <span class="tiers">sweet ${c.sweet}／soft ${c.soft}／hard ${c.hard}（${esc(c.axis)}）</span></h2>
<p class="meta">超 soft 警告、超 hard 硬擋，改用 ${esc(c.escalateTo.join('／'))}；density 每件 soft ${c.density.soft}／hard ${c.density.hard} ${esc(c.density.unit)}</p>
<div class="bricks" aria-label="${esc(d.uid)} hard ${c.hard} 件佔位磚"></div>
</section>`;
}).join('\n');
const html = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>VERI stressDoc 天花板牆（662 件）</title>
<style>
:root{--paper:#f4f1e8;--ink:#22301f;--muted:#5c6656;--accent:#2e5c3f;--sage:#7a9e7e;--warn:#a75154;--line:#d8d2c0}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:system-ui,"Noto Sans TC",sans-serif}
main{max-width:1200px;margin:0 auto;padding:24px 16px 64px}
h1{font-size:20px;margin:0 0 8px}.lede{font-size:13px;color:var(--muted);margin:0 0 24px;line-height:1.7}
.stress{background:#fffdf6;border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:0 0 12px}
.stress h2{font-size:16px;margin:0 0 4px}.tiers{font-size:13px;color:var(--accent);font-weight:600}
.meta{font-size:13px;color:var(--muted);margin:0 0 8px;line-height:1.6}
.bricks{display:flex;flex-wrap:wrap;gap:4px}
.brick{width:44px;height:28px;border-radius:4px;background:var(--sage);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center}
.brick.soft{background:var(--accent)}.brick.hard{background:var(--warn)}
@media (max-width:600px){main{padding:16px 12px 48px}.brick{width:38px}}
</style></head><body><main>
<h1>VERI stressDoc 天花板牆</h1>
<p class="lede">662 件逐節 hard（582 正本＋空缺母實作 80） 件數佔位磚樣本（綠＝sweet 內、深綠＝soft 段、紅＝hard 段）。佔位磚非逐件真渲染精修；三段推導與 escalateTo 對映 E4，排 BACKLOG 逐件渲染複量。錨點格式 stress-wall.html#&lt;uid&gt;。</p>
${sections}
</main>
<script>
for (const s of document.querySelectorAll('.stress')) {
  const hard = +s.dataset.hard, soft = +s.dataset.soft, sweet = +s.dataset.sweet;
  const box = s.querySelector('.bricks');
  let h = '';
  for (let i = 1; i <= hard; i++) h += '<span class="brick' + (i > soft ? ' hard' : i > sweet ? ' soft' : '') + '">' + i + '</span>';
  box.innerHTML = h;
}
</script></body></html>
`;
const out = path.join(here, 'stress-wall.html');
writeFileSync(out, html);
const anchors = (html.match(/class="stress"/g) || []).length;
console.log(`stress-wall.html ${ALL_DEFS.length} 節、錨點 ${anchors}、${html.length} bytes`);
if (anchors !== ALL_DEFS.length) process.exit(1);
