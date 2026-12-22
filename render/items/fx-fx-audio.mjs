// VERI render item fx:fx-audio（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-audio／variant fx-audio-variant-ui-click／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "fx-audio";
export const entry = {
  kind: "ui",
  label: "音效效果", mother: "fx-audio", variant: "fx-audio-variant-ui-click",
  strength: 1, defDuration: 160, source: 'prepared-implemented 2026-12-22',
  wire: "fx-audio", slots: ["fx-audio.clickTone","fx-audio.confirmTone","fx-audio.errorTone","fx-audio.volume","fx-audio.mute"],
  defaults: {"text":"音效標本","durationMs":160,"strength":1},
  demo: "<span class=\"fx-fx-audio\" data-prepared=\"fx-audio\" role=\"img\" aria-label=\"音效效果示範\">音效標本</span>",
  css: ".fx-fx-audio{--fx-ms:var(--d,160ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-fx-audio var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-fx-audio{0%{transform:scale(1)}40%{transform:scale(.92)}100%{transform:scale(1)}}\n@media (prefers-reduced-motion:reduce){.fx-fx-audio{animation:none}}",
};
