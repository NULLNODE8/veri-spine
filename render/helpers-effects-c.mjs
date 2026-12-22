// VERI render helpers（effects-c，由 gen-items.mjs 自 effects-calibration-c.mjs 原文切片生成）
// Calibration C類053-063 fx library轉譯註冊（101顆新註冊，9顆已在web builder不重複）。
// 誠實標：回交為定義/參數規格層，css為通用終態轉場拼裝，非逐顆精修實作；逐顆mechanism/params正本在 calibration-c-verify/delivery 各單registry.json。
// @bundle-exclude-begin
export const makeCalibrationCEffect = ([id, label, kind, cat]) => ({
  kind, label, source: 'fxliba:' + cat + ' C類轉譯053-063',
  css: '.fx-' + id + '{transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)} @media(prefers-reduced-motion:reduce){.fx-' + id + '{transition:none}}'
});
// @bundle-exclude-end
