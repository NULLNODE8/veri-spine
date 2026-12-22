// VERI render item fx:chart-filter-interpolate（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-data-morph／variant fx-data-morph-variant-filter-morph／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "chart-filter-interpolate";
export const entry = {
  kind: "ui",
  label: "圖表篩選插值", mother: "fx-data-morph", variant: "fx-data-morph-variant-filter-morph",
  strength: 2, defDuration: 480, source: 'prepared-implemented 2026-12-22',
  wire: "chart-filter-interpolate", slots: ["fx-data-morph.interpolate","fx-data-morph.drawPath","fx-data-morph.staggerSeries","fx-data-morph.tooltipFollow","fx-data-morph.reduceMotion"],
  defaults: {"text":"篩選變形","durationMs":480,"strength":2},
  demo: "<span class=\"fx-chart-filter-interpolate\" data-prepared=\"chart-filter-interpolate\" role=\"img\" aria-label=\"圖表篩選插值示範\">篩選變形</span>",
  css: ".fx-chart-filter-interpolate{--fx-ms:var(--d,480ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-chart-filter-interpolate var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-chart-filter-interpolate{from{transform:scaleX(.4);opacity:.5}to{transform:scaleX(1);opacity:1}}\n@media (prefers-reduced-motion:reduce){.fx-chart-filter-interpolate{animation:none}}",
};
