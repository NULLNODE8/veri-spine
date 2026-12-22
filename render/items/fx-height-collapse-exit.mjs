// VERI render item fx:height-collapse-exit（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-exit／variant fx-exit-variant-collapse／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "height-collapse-exit";
export const entry = {
  kind: "ui",
  label: "高度收合離場", mother: "fx-exit", variant: "fx-exit-variant-collapse",
  strength: 2, defDuration: 360, source: 'prepared-implemented 2026-12-22',
  wire: "height-collapse-exit", slots: ["fx-exit.trigger","fx-exit.direction","fx-exit.fade","fx-exit.collapse","fx-exit.reduceMotion"],
  defaults: {"text":"收合消失","durationMs":360,"strength":2},
  demo: "<span class=\"fx-height-collapse-exit\" data-prepared=\"height-collapse-exit\" role=\"img\" aria-label=\"高度收合離場示範\">收合消失</span>",
  css: ".fx-height-collapse-exit{--fx-ms:var(--d,360ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-height-collapse-exit var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-height-collapse-exit{from{opacity:1;max-height:120px}to{opacity:0;max-height:0;padding-top:0;padding-bottom:0}}\n@media (prefers-reduced-motion:reduce){.fx-height-collapse-exit{animation:none}}",
};
