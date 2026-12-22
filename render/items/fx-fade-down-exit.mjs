// VERI render item fx:fade-down-exit（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-exit／variant fx-exit-variant-fade-out／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fade-down-exit";
export const entry = {
  kind: "ui",
  label: "淡出下沉離場", mother: "fx-exit", variant: "fx-exit-variant-fade-out",
  strength: 2, defDuration: 280, source: 'prepared-implemented 2026-12-22',
  wire: "fade-down-exit", slots: ["fx-exit.trigger","fx-exit.direction","fx-exit.fade","fx-exit.collapse","fx-exit.reduceMotion"],
  defaults: {"text":"淡出下沉","durationMs":280,"strength":2},
  demo: "<span class=\"fx-fade-down-exit\" data-prepared=\"fade-down-exit\" role=\"img\" aria-label=\"淡出下沉離場示範\">淡出下沉</span>",
  css: ".fx-fade-down-exit{--fx-ms:var(--d,280ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fade-down-exit var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fade-down-exit{from{opacity:1;transform:none}to{opacity:0;transform:translateY(14px)}}\n@media (prefers-reduced-motion:reduce){.fx-fade-down-exit{animation:none}}",
};
