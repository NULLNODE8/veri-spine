// VERI render item fx:card-3d-tilt（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-3d／variant fx-3d-variant-tilt／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "card-3d-tilt";
export const entry = {
  kind: "ui",
  label: "卡片 3D 傾斜", mother: "fx-3d", variant: "fx-3d-variant-tilt",
  strength: 2, defDuration: 300, source: 'prepared-implemented 2026-12-22',
  wire: "card-3d-tilt", slots: ["fx-3d.perspective","fx-3d.rotateAxis","fx-3d.backface","fx-3d.glare","fx-3d.perfBudget"],
  defaults: {"text":"傾斜卡片","durationMs":300,"strength":2},
  demo: "<span class=\"fx-card-3d-tilt\" data-prepared=\"card-3d-tilt\" role=\"img\" aria-label=\"卡片 3D 傾斜示範\">傾斜卡片</span>",
  css: ".fx-card-3d-tilt{--fx-ms:var(--d,300ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-card-3d-tilt var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-card-3d-tilt{from{transform:perspective(700px) rotateY(0)}to{transform:perspective(700px) rotateY(18deg) rotateX(6deg)}}\n@media (prefers-reduced-motion:reduce){.fx-card-3d-tilt{animation:none}}",
};
