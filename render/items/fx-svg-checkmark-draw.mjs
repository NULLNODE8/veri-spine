// VERI render item fx:svg-checkmark-draw（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-success／variant fx-success-variant-checkmark／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "svg-checkmark-draw";
export const entry = {
  kind: "narrative",
  label: "勾選描繪", mother: "fx-success", variant: "fx-success-variant-checkmark",
  strength: 2, defDuration: 560, source: 'prepared-implemented 2026-12-22',
  wire: "svg-checkmark-draw", slots: ["fx-success.checkmarkPath","fx-success.burst","fx-success.tone","fx-success.haptic","fx-success.reduceMotion"],
  defaults: {"text":"完成","durationMs":560,"strength":2},
  demo: "<span class=\"fx-svg-checkmark-draw\" data-prepared=\"svg-checkmark-draw\" role=\"img\" aria-label=\"勾選描繪示範\">完成</span>",
  css: ".fx-svg-checkmark-draw{--fx-ms:var(--d,560ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-svg-checkmark-draw var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-svg-checkmark-draw{from{stroke-dashoffset:60;transform:scale(.9)}to{stroke-dashoffset:0;transform:scale(1)}}\n@media (prefers-reduced-motion:reduce){.fx-svg-checkmark-draw{animation:none}}",
};
