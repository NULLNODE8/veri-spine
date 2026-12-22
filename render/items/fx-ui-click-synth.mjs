// VERI render item fx:ui-click-synth（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-audio／variant fx-audio-variant-ui-click／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "ui-click-synth";
export const entry = {
  kind: "ui",
  label: "介面點擊音", mother: "fx-audio", variant: "fx-audio-variant-ui-click",
  strength: 1, defDuration: 120, source: 'prepared-implemented 2026-12-22',
  wire: "ui-click-synth", slots: ["fx-audio.clickTone","fx-audio.confirmTone","fx-audio.errorTone","fx-audio.volume","fx-audio.mute"],
  defaults: {"text":"點擊","durationMs":120,"strength":1},
  demo: "<span class=\"fx-ui-click-synth\" data-prepared=\"ui-click-synth\" role=\"img\" aria-label=\"介面點擊音示範\">點擊</span>",
  css: ".fx-ui-click-synth{--fx-ms:var(--d,120ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-ui-click-synth var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-ui-click-synth{0%{transform:scale(1)}40%{transform:scale(.92)}100%{transform:scale(1)}}\n@media (prefers-reduced-motion:reduce){.fx-ui-click-synth{animation:none}}",
};
