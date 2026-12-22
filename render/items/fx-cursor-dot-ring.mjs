// VERI render item fx:cursor-dot-ring（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-cursor／variant fx-cursor-variant-dot-ring／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "cursor-dot-ring";
export const entry = {
  kind: "ui",
  label: "游標點環", mother: "fx-cursor", variant: "fx-cursor-variant-dot-ring",
  strength: 1, defDuration: 160, source: 'prepared-implemented 2026-12-22',
  wire: "cursor-dot-ring", slots: ["fx-cursor.shape","fx-cursor.label","fx-cursor.blendMode","fx-cursor.lag","fx-cursor.disableTouch"],
  defaults: {"text":"點＋環","durationMs":160,"strength":1},
  demo: "<span class=\"fx-cursor-dot-ring\" data-prepared=\"cursor-dot-ring\" role=\"img\" aria-label=\"游標點環示範\">點＋環</span>",
  css: ".fx-cursor-dot-ring{--fx-ms:var(--d,160ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-cursor-dot-ring var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-cursor-dot-ring{from{transform:translate(0,0)}to{transform:translate(26px,10px)}}\n@media (prefers-reduced-motion:reduce){.fx-cursor-dot-ring{animation:none}}",
};
