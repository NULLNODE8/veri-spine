// VERI render item fx:fx-idle（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-idle／variant fx-idle-variant-pulse-dot／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-idle";
export const entry = {
  kind: "narrative",
  label: "待機效果", mother: "fx-idle", variant: "fx-idle-variant-pulse-dot",
  strength: 1, defDuration: 1600, source: 'prepared-implemented 2026-12-22',
  wire: "fx-idle", slots: ["fx-idle.cycle","fx-idle.amplitude","fx-idle.phase","fx-idle.pauseOffscreen","fx-idle.reduceMotion"],
  defaults: {"text":"待機標本","durationMs":1600,"strength":1},
  demo: "<span class=\"fx-fx-idle\" data-prepared=\"fx-idle\" role=\"img\" aria-label=\"待機效果示範\">待機標本</span>",
  css: ".fx-fx-idle{--fx-ms:var(--d,1600ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-idle var(--fx-ms) cubic-bezier(.2,.8,.25,1) 3 both}\n@keyframes kf-fx-idle{0%{box-shadow:0 0 0 0 rgb(46 92 63/.45)}100%{box-shadow:0 0 0 16px rgb(46 92 63/0)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-idle{animation:none}}",
};
