// VERI render item fx:fx-error（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-error／variant fx-error-variant-shake／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-error";
export const entry = {
  kind: "ui",
  label: "錯誤效果", mother: "fx-error", variant: "fx-error-variant-shake",
  strength: 3, defDuration: 300, source: 'prepared-implemented 2026-12-22',
  wire: "fx-error", slots: ["fx-error.shakeAxis","fx-error.amplitude","fx-error.flashTone","fx-error.haptic","fx-error.a11y"],
  defaults: {"text":"錯誤標本","durationMs":300,"strength":3},
  demo: "<span class=\"fx-fx-error\" data-prepared=\"fx-error\" role=\"img\" aria-label=\"錯誤效果示範\">錯誤標本</span>",
  css: ".fx-fx-error{--fx-ms:var(--d,300ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-error var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-error{0%,100%{transform:none}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-error{animation:none}}",
};
