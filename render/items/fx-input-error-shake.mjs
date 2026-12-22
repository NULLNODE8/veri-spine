// VERI render item fx:input-error-shake（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-error／variant fx-error-variant-shake／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "input-error-shake";
export const entry = {
  kind: "ui",
  label: "輸入錯誤搖晃", mother: "fx-error", variant: "fx-error-variant-shake",
  strength: 3, defDuration: 320, source: 'prepared-implemented 2026-12-22',
  wire: "input-error-shake", slots: ["fx-error.shakeAxis","fx-error.amplitude","fx-error.flashTone","fx-error.haptic","fx-error.a11y"],
  defaults: {"text":"末五碼錯誤","durationMs":320,"strength":3},
  demo: "<span class=\"fx-input-error-shake\" data-prepared=\"input-error-shake\" role=\"img\" aria-label=\"輸入錯誤搖晃示範\">末五碼錯誤</span>",
  css: ".fx-input-error-shake{--fx-ms:var(--d,320ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-input-error-shake var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-input-error-shake{0%,100%{transform:none}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}\n@media (prefers-reduced-motion:reduce){.fx-input-error-shake{animation:none}}",
};
