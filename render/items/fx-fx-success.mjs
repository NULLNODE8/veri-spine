// VERI render item fx:fx-success（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-success／variant fx-success-variant-checkmark／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-success";
export const entry = {
  kind: "narrative",
  label: "成功效果", mother: "fx-success", variant: "fx-success-variant-checkmark",
  strength: 2, defDuration: 520, source: 'prepared-implemented 2026-12-22',
  wire: "fx-success", slots: ["fx-success.checkmarkPath","fx-success.burst","fx-success.tone","fx-success.haptic","fx-success.reduceMotion"],
  defaults: {"text":"成功標本","durationMs":520,"strength":2},
  demo: "<span class=\"fx-fx-success\" data-prepared=\"fx-success\" role=\"img\" aria-label=\"成功效果示範\">成功標本</span>",
  css: ".fx-fx-success{--fx-ms:var(--d,520ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-success var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-success{from{stroke-dashoffset:60;transform:scale(.9)}to{stroke-dashoffset:0;transform:scale(1)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-success{animation:none}}",
};
