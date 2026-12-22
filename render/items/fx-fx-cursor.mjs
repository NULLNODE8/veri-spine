// VERI render item fx:fx-cursor（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-cursor／variant fx-cursor-variant-dot-ring／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-cursor";
export const entry = {
  kind: "ui",
  label: "游標效果", mother: "fx-cursor", variant: "fx-cursor-variant-dot-ring",
  strength: 1, defDuration: 180, source: 'prepared-implemented 2026-12-22',
  wire: "fx-cursor", slots: ["fx-cursor.shape","fx-cursor.label","fx-cursor.blendMode","fx-cursor.lag","fx-cursor.disableTouch"],
  defaults: {"text":"游標標本","durationMs":180,"strength":1},
  demo: "<span class=\"fx-fx-cursor\" data-prepared=\"fx-cursor\" role=\"img\" aria-label=\"游標效果示範\">游標標本</span>",
  css: ".fx-fx-cursor{--fx-ms:var(--d,180ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-cursor var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-cursor{from{transform:translate(0,0)}to{transform:translate(26px,10px)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-cursor{animation:none}}",
};
