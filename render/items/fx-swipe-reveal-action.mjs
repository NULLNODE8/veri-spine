// VERI render item fx:swipe-reveal-action（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-gesture／variant fx-gesture-variant-swipe-action／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "swipe-reveal-action";
export const entry = {
  kind: "ui",
  label: "滑動露出動作", mother: "fx-gesture", variant: "fx-gesture-variant-swipe-action",
  strength: 2, defDuration: 260, source: 'prepared-implemented 2026-12-22',
  wire: "swipe-reveal-action", slots: ["fx-gesture.threshold","fx-gesture.rubberBand","fx-gesture.revealAction","fx-gesture.pinchScale","fx-gesture.snap"],
  defaults: {"text":"左滑刪除","durationMs":260,"strength":2},
  demo: "<span class=\"fx-swipe-reveal-action\" data-prepared=\"swipe-reveal-action\" role=\"img\" aria-label=\"滑動露出動作示範\">左滑刪除</span>",
  css: ".fx-swipe-reveal-action{--fx-ms:var(--d,260ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-swipe-reveal-action var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-swipe-reveal-action{0%{transform:none}55%{transform:translateX(-44px)}100%{transform:none}}\n@media (prefers-reduced-motion:reduce){.fx-swipe-reveal-action{animation:none}}",
};
