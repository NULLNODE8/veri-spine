// VERI render helpers（common，由 gen-items.mjs 自 skeletons-common.mjs 原文切片生成）
// 共通基礎骨架第1批（2026-12-22 元件補齊）：8件定義+renderer，模組化獨立檔。
// 容量鎖：連結≤6/欄≤4/頁碼≤7/表欄≤8列≤50/行動≤2/欄位≤6/三態文案≤40字/次要≤1，
// validate 門禁在 core/validate.mjs，樣式 cb-* 在 core/page-css.mjs，互動在 page-runtime.js。
export const escC = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const listC = (a, fn) => (Array.isArray(a) ? a : []).map(fn).join('');
export const cellsC = s => String(s ?? '').split('|').map(x => x.trim());

