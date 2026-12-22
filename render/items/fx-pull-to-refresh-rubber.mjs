// VERI render item fx:pull-to-refresh-rubber（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-gesture／variant fx-gesture-variant-pull-refresh／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "pull-to-refresh-rubber";
export const entry = {
  kind: "ui",
  label: "下拉刷新橡皮筋", mother: "fx-gesture", variant: "fx-gesture-variant-pull-refresh",
  strength: 2, defDuration: 420, source: 'prepared-implemented 2026-12-22',
  wire: "pull-to-refresh-rubber", slots: ["fx-gesture.threshold","fx-gesture.rubberBand","fx-gesture.revealAction","fx-gesture.pinchScale","fx-gesture.snap"],
  defaults: {"text":"下拉刷新","durationMs":420,"strength":2},
  demo: "<span class=\"fx-pull-to-refresh-rubber\" data-prepared=\"pull-to-refresh-rubber\" role=\"img\" aria-label=\"下拉刷新橡皮筋示範\">下拉刷新</span>",
  css: ".fx-pull-to-refresh-rubber{--fx-ms:var(--d,420ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-pull-to-refresh-rubber var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-pull-to-refresh-rubber{0%{transform:none}50%{transform:translateY(22px)}100%{transform:none}}\n@media (prefers-reduced-motion:reduce){.fx-pull-to-refresh-rubber{animation:none}}",
};
