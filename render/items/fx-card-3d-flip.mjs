// VERI render item fx:card-3d-flip（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-3d／variant fx-3d-variant-flip／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "card-3d-flip";
export const entry = {
  kind: "ui",
  label: "卡片 3D 翻面", mother: "fx-3d", variant: "fx-3d-variant-flip",
  strength: 2, defDuration: 520, source: 'prepared-implemented 2026-12-22',
  wire: "card-3d-flip", slots: ["fx-3d.perspective","fx-3d.rotateAxis","fx-3d.backface","fx-3d.glare","fx-3d.perfBudget"],
  defaults: {"text":"翻面卡片","durationMs":520,"strength":2},
  demo: "<span class=\"fx-card-3d-flip\" data-prepared=\"card-3d-flip\" role=\"img\" aria-label=\"卡片 3D 翻面示範\">翻面卡片</span>",
  css: ".fx-card-3d-flip{--fx-ms:var(--d,520ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-card-3d-flip var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-card-3d-flip{from{transform:perspective(700px) rotateY(0)}to{transform:perspective(700px) rotateY(180deg)}}\n@media (prefers-reduced-motion:reduce){.fx-card-3d-flip{animation:none}}",
};
