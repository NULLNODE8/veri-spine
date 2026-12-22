// VERI render item fx:fx-data-morph（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-data-morph／variant fx-data-morph-variant-bar-grow／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-data-morph";
export const entry = {
  kind: "ui",
  label: "數據變形效果", mother: "fx-data-morph", variant: "fx-data-morph-variant-bar-grow",
  strength: 2, defDuration: 560, source: 'prepared-implemented 2026-12-22',
  wire: "fx-data-morph", slots: ["fx-data-morph.interpolate","fx-data-morph.drawPath","fx-data-morph.staggerSeries","fx-data-morph.tooltipFollow","fx-data-morph.reduceMotion"],
  defaults: {"text":"數據標本","durationMs":560,"strength":2},
  demo: "<span class=\"fx-fx-data-morph\" data-prepared=\"fx-data-morph\" role=\"img\" aria-label=\"數據變形效果示範\">數據標本</span>",
  css: ".fx-fx-data-morph{--fx-ms:var(--d,560ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-data-morph var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-data-morph{from{transform:scaleY(.15)}to{transform:scaleY(1)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-data-morph{animation:none}}",
};
