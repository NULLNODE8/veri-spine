// VERI render item fx:ai-thinking-wave（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-idle／variant fx-idle-variant-ai-wave／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "ai-thinking-wave";
export const entry = {
  kind: "narrative",
  label: "AI 思考波", mother: "fx-idle", variant: "fx-idle-variant-ai-wave",
  strength: 1, defDuration: 1200, source: 'prepared-implemented 2026-12-22',
  wire: "ai-thinking-wave", slots: ["fx-idle.cycle","fx-idle.amplitude","fx-idle.phase","fx-idle.pauseOffscreen","fx-idle.reduceMotion"],
  defaults: {"text":"思考中","durationMs":1200,"strength":1},
  demo: "<span class=\"fx-ai-thinking-wave\" data-prepared=\"ai-thinking-wave\" role=\"img\" aria-label=\"AI 思考波示範\">思考中</span>",
  css: ".fx-ai-thinking-wave{--fx-ms:var(--d,1200ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-ai-thinking-wave var(--fx-ms) cubic-bezier(.2,.8,.25,1) 3 both}\n@keyframes kf-ai-thinking-wave{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@media (prefers-reduced-motion:reduce){.fx-ai-thinking-wave{animation:none}}",
};
