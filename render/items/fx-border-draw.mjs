// VERI render item fx:border-draw（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'border-draw';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '邊框描繪',   params: [{ key: 'width', label: '線寬', min: 1, max: 6, step: 1, def: 3, unit: 'px' }], css: '.fx-border-draw{box-shadow:inset 0 0 0 0 var(--structure);transition:box-shadow var(--d) cubic-bezier(.22,1,.36,1)} .fx-border-draw:hover{box-shadow:inset 0 0 0 calc(var(--p-width,3)*1px) var(--structure)}' }/*ENTRY-END*/;
