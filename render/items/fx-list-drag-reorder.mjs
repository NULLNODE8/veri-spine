// VERI render item fx:list-drag-reorder（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-drag／variant fx-drag-variant-reorder／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "list-drag-reorder";
export const entry = {
  kind: "ui",
  label: "清單拖曳排序", mother: "fx-drag", variant: "fx-drag-variant-reorder",
  strength: 2, defDuration: 240, source: 'prepared-implemented 2026-12-22',
  wire: "list-drag-reorder", slots: ["fx-drag.handle","fx-drag.ghost","fx-drag.dropZone","fx-drag.snap","fx-drag.a11y"],
  defaults: {"text":"拖我排序","durationMs":240,"strength":2},
  demo: "<span class=\"fx-list-drag-reorder\" data-prepared=\"list-drag-reorder\" role=\"img\" aria-label=\"清單拖曳排序示範\">拖我排序</span>",
  css: ".fx-list-drag-reorder{--fx-ms:var(--d,240ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-list-drag-reorder var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-list-drag-reorder{0%{transform:none}45%{transform:translateY(-8px) scale(1.03)}100%{transform:none}}\n@media (prefers-reduced-motion:reduce){.fx-list-drag-reorder{animation:none}}",
};
