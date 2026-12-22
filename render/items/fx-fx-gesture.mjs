// VERI render item fx:fx-gesture（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-gesture／variant fx-gesture-variant-swipe-action／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-gesture";
export const entry = {
  kind: "ui",
  label: "手勢效果", mother: "fx-gesture", variant: "fx-gesture-variant-swipe-action",
  strength: 2, defDuration: 280, source: 'prepared-implemented 2026-12-22',
  wire: "fx-gesture", slots: ["fx-gesture.threshold","fx-gesture.rubberBand","fx-gesture.revealAction","fx-gesture.pinchScale","fx-gesture.snap"],
  defaults: {"text":"手勢標本","durationMs":280,"strength":2},
  demo: "<span class=\"fx-fx-gesture\" data-prepared=\"fx-gesture\" role=\"img\" aria-label=\"手勢效果示範\">手勢標本</span>",
  css: ".fx-fx-gesture{--fx-ms:var(--d,280ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-gesture var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-gesture{0%{transform:none}55%{transform:translateX(-44px)}100%{transform:none}}\n@media (prefers-reduced-motion:reduce){.fx-fx-gesture{animation:none}}",
};
