// VERI render item fx:status-chime-audio（空缺母/藍圖實作 2026-12-22，prepared-gen.mjs 生成勿手改）
// 母 fx-audio／variant fx-audio-variant-notify／時長強度 E4 工程歸納排 BACKLOG，真機未驗
export const id = "status-chime-audio";
export const entry = {
  kind: "ui",
  label: "狀態提示音", mother: "fx-audio", variant: "fx-audio-variant-notify",
  strength: 1, defDuration: 420, source: 'prepared-implemented 2026-12-22',
  wire: "status-chime-audio", slots: ["fx-audio.clickTone","fx-audio.confirmTone","fx-audio.errorTone","fx-audio.volume","fx-audio.mute"],
  defaults: {"text":"核銷完成","durationMs":420,"strength":1},
  demo: "<span class=\"fx-status-chime-audio\" data-prepared=\"status-chime-audio\" role=\"img\" aria-label=\"狀態提示音示範\">核銷完成</span>",
  css: ".fx-status-chime-audio{--fx-ms:var(--d,420ms);display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:8px;background:var(--tint,#e9efe6);color:var(--ink,#22301f);font-size:16px;transform-origin:center;animation:kf-status-chime-audio var(--fx-ms) cubic-bezier(.2,.8,.25,1) 1 both}\n@keyframes kf-status-chime-audio{0%{transform:scale(1)}40%{transform:scale(.92)}100%{transform:scale(1)}}\n@media (prefers-reduced-motion:reduce){.fx-status-chime-audio{animation:none}}",
};
