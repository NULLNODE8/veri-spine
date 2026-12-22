// VERI render item fx:kanban-card-drop（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-drag／variant fx-drag-variant-kanban-drop／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "kanban-card-drop";
export const entry = {
  kind: "ui",
  label: "看板卡片放下", mother: "fx-drag", variant: "fx-drag-variant-kanban-drop",
  strength: 2, defDuration: 200, source: 'prepared-implemented 2026-12-22',
  wire: "kanban-card-drop", slots: ["fx-drag.handle","fx-drag.ghost","fx-drag.dropZone","fx-drag.snap","fx-drag.a11y"],
  defaults: {"text":"放下卡片","durationMs":200,"strength":2},
  demo: "<span class=\"fx-kanban-card-drop\" data-prepared=\"kanban-card-drop\" role=\"img\" aria-label=\"看板卡片放下示範\">放下卡片</span>",
  css: ".fx-kanban-card-drop{--fx-ms:var(--d,200ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-kanban-card-drop var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-kanban-card-drop{0%{transform:none}45%{transform:translateY(-8px) scale(1.03)}100%{transform:none}}\n@media (prefers-reduced-motion:reduce){.fx-kanban-card-drop{animation:none}}",
};
