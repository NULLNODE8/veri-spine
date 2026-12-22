// VERI render item fx:error-pulse-ring（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-error／variant fx-error-variant-pulse-ring／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "error-pulse-ring";
export const entry = {
  kind: "ui",
  label: "錯誤脈衝環", mother: "fx-error", variant: "fx-error-variant-pulse-ring",
  strength: 2, defDuration: 480, source: 'prepared-implemented 2026-12-22',
  wire: "error-pulse-ring", slots: ["fx-error.shakeAxis","fx-error.amplitude","fx-error.flashTone","fx-error.haptic","fx-error.a11y"],
  defaults: {"text":"驗證失敗","durationMs":480,"strength":2},
  demo: "<span class=\"fx-error-pulse-ring\" data-prepared=\"error-pulse-ring\" role=\"img\" aria-label=\"錯誤脈衝環示範\">驗證失敗</span>",
  css: ".fx-error-pulse-ring{--fx-ms:var(--d,480ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-error-pulse-ring var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-error-pulse-ring{0%{box-shadow:0 0 0 0 rgb(167 81 84/.5)}100%{box-shadow:0 0 0 18px rgb(167 81 84/0)}}\n@media (prefers-reduced-motion:reduce){.fx-error-pulse-ring{animation:none}}",
};
