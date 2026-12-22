// VERI render item fx:click-stepper（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'click-stepper';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '步進跳動',   css: '.fx-click-stepper output{display:inline-block} .fx-click-stepper output.bump{animation:bump var(--d) cubic-bezier(.22,1,.36,1)} @keyframes bump{0%{transform:scale(1)}40%{transform:scale(1.25)}100%{transform:scale(1)}}' }/*ENTRY-END*/;
