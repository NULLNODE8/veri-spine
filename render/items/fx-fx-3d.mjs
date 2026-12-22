// VERI render item fx:fx-3d（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-3d／variant fx-3d-variant-tilt／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-3d";
export const entry = {
  kind: "ui",
  label: "3D 效果", mother: "fx-3d", variant: "fx-3d-variant-tilt",
  strength: 2, defDuration: 400, source: 'prepared-implemented 2026-12-22',
  wire: "fx-3d", slots: ["fx-3d.perspective","fx-3d.rotateAxis","fx-3d.backface","fx-3d.glare","fx-3d.perfBudget"],
  defaults: {"text":"3D 標本","durationMs":400,"strength":2},
  demo: "<span class=\"fx-fx-3d\" data-prepared=\"fx-3d\" role=\"img\" aria-label=\"3D 效果示範\">3D 標本</span>",
  css: ".fx-fx-3d{--fx-ms:var(--d,400ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-3d var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-3d{from{transform:perspective(700px) rotateY(0)}to{transform:perspective(700px) rotateY(18deg) rotateX(6deg)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-3d{animation:none}}",
};
