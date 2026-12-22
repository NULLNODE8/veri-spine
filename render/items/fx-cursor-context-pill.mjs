// VERI render item fx:cursor-context-pill（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-cursor／variant fx-cursor-variant-label-pill／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "cursor-context-pill";
export const entry = {
  kind: "ui",
  label: "游標情境膠囊", mother: "fx-cursor", variant: "fx-cursor-variant-label-pill",
  strength: 1, defDuration: 200, source: 'prepared-implemented 2026-12-22',
  wire: "cursor-context-pill", slots: ["fx-cursor.shape","fx-cursor.label","fx-cursor.blendMode","fx-cursor.lag","fx-cursor.disableTouch"],
  defaults: {"text":"拖曳","durationMs":200,"strength":1},
  demo: "<span class=\"fx-cursor-context-pill\" data-prepared=\"cursor-context-pill\" role=\"img\" aria-label=\"游標情境膠囊示範\">拖曳</span>",
  css: ".fx-cursor-context-pill{--fx-ms:var(--d,200ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-cursor-context-pill var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-cursor-context-pill{from{transform:translate(0,0)}to{transform:translate(26px,10px)}}\n@media (prefers-reduced-motion:reduce){.fx-cursor-context-pill{animation:none}}",
};
