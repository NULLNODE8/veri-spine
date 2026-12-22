// VERI render item fx:chart-bar-grow（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-data-morph／variant fx-data-morph-variant-bar-grow／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "chart-bar-grow";
export const entry = {
  kind: "ui",
  label: "長條圖生長", mother: "fx-data-morph", variant: "fx-data-morph-variant-bar-grow",
  strength: 2, defDuration: 640, source: 'prepared-implemented 2026-12-22',
  wire: "chart-bar-grow", slots: ["fx-data-morph.interpolate","fx-data-morph.drawPath","fx-data-morph.staggerSeries","fx-data-morph.tooltipFollow","fx-data-morph.reduceMotion"],
  defaults: {"text":"營收長條","durationMs":640,"strength":2},
  demo: "<span class=\"fx-chart-bar-grow\" data-prepared=\"chart-bar-grow\" role=\"img\" aria-label=\"長條圖生長示範\">營收長條</span>",
  css: ".fx-chart-bar-grow{--fx-ms:var(--d,640ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-chart-bar-grow var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-chart-bar-grow{from{transform:scaleY(.15)}to{transform:scaleY(1)}}\n@media (prefers-reduced-motion:reduce){.fx-chart-bar-grow{animation:none}}",
};
