// VERI render helpers（commerce，由 gen-items.mjs 自 skeletons-commerce.mjs 原文切片生成）
// 商品販售骨架第2批（2026-12-22 Calibration 回交驗證通過後註冊）：8件定義+renderer。
// 原回交在 component-batch2-verify/delivery/（原檔不改）；本檔轉 web builder 格式
// label/slots/defaults/render(s,x)，容量鎖：品項≤20/圖≤6軸≤2/每軸選項≤8/排序≤5/
// 區間≤6/庫存文案≤8字/明細≤20列/退換條件≤5，validate 門禁在 core/validate.mjs，
// 樣式 cm-* 在 core/page-css.mjs，互動在 page-runtime.js（.cm-root block）。
export const escM = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const listM = (a, fn) => (Array.isArray(a) ? a : []).map(fn).join('');
export const moneyM = n => 'NT$' + Math.round(Number(n) || 0).toLocaleString('en-US');
export const stockInfoM = (stock, low = 5, label = '') => {
  const n = Math.max(0, Math.floor(Number(stock) || 0));
  if (n === 0) return { state: '售完', code: 'sold-out', label: label || '已售完' };
  if (n <= low) return { state: '低庫存', code: 'low', label: label || `僅剩 ${n} 件` };
  return { state: '充足', code: 'in-stock', label: label || '現貨充足' };
};
export const badgeM = (stock, low, label) => {
  const i = stockInfoM(stock, low, label);
  return `<span class="cm-stock-badge cm-stock-${i.code}" data-component="stock-badge" data-state="${i.state}" aria-live="polite">${escM(i.label)}</span>`;
};
export const pickerM = axes => listM(axes, ax => {
  const opts = Array.isArray(ax.options) ? ax.options : [];
  const sel = opts.find(o => o.selected && !o.soldOut) || opts.find(o => !o.soldOut);
  return `<div class="cm-vp-axis" data-axis-id="${escM(ax.id)}"><div class="cm-vp-head">`
    + `<span class="cm-vp-label">${escM(ax.label)}</span><span class="cm-vp-current" data-vp-current="${escM(ax.id)}">${escM(sel ? sel.label : '未選擇')}</span></div>`
    + `<div class="cm-vp-opts" role="group" aria-label="${escM(ax.label)} 選擇">`
    + listM(opts, o => {
      const sold = Boolean(o.soldOut || o.stock === 0), on = !sold && sel && o.id === sel.id;
      return `<button type="button" class="cm-btn cm-opt-btn${on ? ' is-selected' : ''}${sold ? ' is-soldout' : ''}" data-vp-axis="${escM(ax.id)}" data-vp-opt="${escM(o.id)}" data-vp-label="${escM(o.label)}" data-vp-stock="${Number(o.stock ?? 0)}" data-state="${sold ? '售完選項' : on ? '已選' : '可選'}" aria-pressed="${on}" ${sold ? 'disabled aria-disabled="true"' : ''}>${escM(o.label)}${sold ? '（售完）' : ''}</button>`;
    }) + '</div></div>';
});
export const AXES = [
  { id: 'color', label: '顏色', options: [
    { id: 'lake', label: '湖青', soldOut: false, selected: true, stock: 12 },
    { id: 'sand', label: '砂米', soldOut: false, selected: false, stock: 3 },
    { id: 'charcoal', label: '炭灰', soldOut: true, selected: false, stock: 0 }] },
  { id: 'size', label: '尺寸', options: [
    { id: 'm', label: 'M（日常）', soldOut: false, selected: true, stock: 12 },
    { id: 'l', label: 'L（通勤）', soldOut: false, selected: false, stock: 3 },
    { id: 'xl', label: 'XL（旅行）', soldOut: true, selected: false, stock: 0 }] }
];

