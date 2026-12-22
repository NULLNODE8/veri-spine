// VERI render helpers（calibration52，由 gen-items.mjs 自 skeletons-calibration52.mjs 原文切片生成）
// 積木第3-9批（2026-12-22 Calibration 100單52單驗證通過後註冊）：44件定義+通用renderer。
// 原回交在 calibration-100-52-verify/delivery/（原檔不改）；回交只有 DEFINITION 無 renderer，
// 本檔以資料表+通用renderer轉 web builder 格式（結構拼裝，逐件精修版面待品味裁決，B待判）。
// 容量鎖在 core/validate.mjs G52_CAP 表，樣式 g52-* 在 core/page-css.mjs，互動在 page-runtime.js。
export const escG = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const fmtG = v => {
  if (v == null) return '';
  if (typeof v === 'boolean') return v ? '是' : '否';
  if (Array.isArray(v)) return v.map(fmtG).filter(Boolean).join('、');
  if (typeof v === 'object') return Object.entries(v).filter(([k]) => !/^(id|activeId|color|caseId)$/.test(k)).map(([,x]) => fmtG(x)).filter(Boolean).join('・');
  return String(v);
};
export const rowG = (k, v) => {
  if (Array.isArray(v)) return '<ul class="g52-list">' + v.map(it =>
    '<li><button type="button" class="g52-item" data-g52-item aria-pressed="false">' + escG(fmtG(it)) + '</button></li>').join('') + '</ul>';
  return '<div class="g52-row"><span class="g52-key">' + escG(k) + '</span><span>' + escG(fmtG(v)) + '</span></div>';
};
// @bundle-exclude-begin
export const makeG52Entry = ([id, label, states, defaults]) => ({
  label, slots: Object.keys(defaults), defaults,
  render: (s, x) => '<section class="sec g52-root" id="' + s.id + '" data-component="' + id + '" data-state="' + escG(states[0]) + '">' + '<div class="g52-head"><h2>' + escG(label) + '</h2><span class="g52-tag" data-g52-state>' + escG(states[0]) + '</span></div>' + Object.entries(x).filter(([k]) => !/^(activeId|caseId)$/.test(k)).map(([k, v]) => rowG(k === 'note' ? '說明' : k, v)).join('') + '<div class="g52-actions"><button type="button" class="g52-btn" data-g52-cycle data-states="' + escG(states.join('|')) + '">切換狀態</button>' + '<span class="g52-status" data-g52-status aria-live="polite"></span></div></section>'
});
// @bundle-exclude-end
