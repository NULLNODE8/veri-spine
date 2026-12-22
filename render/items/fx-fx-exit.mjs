// VERI render item fx:fx-exit（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-exit／variant fx-exit-variant-fade-out／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-exit";
export const entry = {
  kind: "ui",
  label: "離場效果", mother: "fx-exit", variant: "fx-exit-variant-fade-out",
  strength: 2, defDuration: 320, source: 'prepared-implemented 2026-12-22',
  wire: "fx-exit", slots: ["fx-exit.trigger","fx-exit.direction","fx-exit.fade","fx-exit.collapse","fx-exit.reduceMotion"],
  defaults: {"text":"離場標本","durationMs":320,"strength":2},
  demo: "<span class=\"fx-fx-exit\" data-prepared=\"fx-exit\" role=\"img\" aria-label=\"離場效果示範\">離場標本</span>",
  css: ".fx-fx-exit{--fx-ms:var(--d,320ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-exit var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-exit{from{opacity:1;transform:none}to{opacity:0;transform:translateY(14px)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-exit{animation:none}}",
};
