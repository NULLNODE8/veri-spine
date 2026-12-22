// VERI render item fx:mini-confetti-burst（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-success／variant fx-success-variant-confetti／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "mini-confetti-burst";
export const entry = {
  kind: "narrative",
  label: "迷你彩帶爆發", mother: "fx-success", variant: "fx-success-variant-confetti",
  strength: 3, defDuration: 720, source: 'prepared-implemented 2026-12-22',
  wire: "mini-confetti-burst", slots: ["fx-success.checkmarkPath","fx-success.burst","fx-success.tone","fx-success.haptic","fx-success.reduceMotion"],
  defaults: {"text":"慶祝","durationMs":720,"strength":3},
  demo: "<span class=\"fx-mini-confetti-burst\" data-prepared=\"mini-confetti-burst\" role=\"img\" aria-label=\"迷你彩帶爆發示範\">慶祝</span>",
  css: ".fx-mini-confetti-burst{--fx-ms:var(--d,720ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-mini-confetti-burst var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-mini-confetti-burst{from{stroke-dashoffset:60;transform:scale(.9)}to{stroke-dashoffset:0;transform:scale(1)}}\n@media (prefers-reduced-motion:reduce){.fx-mini-confetti-burst{animation:none}}",
};
