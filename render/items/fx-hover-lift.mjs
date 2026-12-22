// VERI render item fx:hover-lift（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'hover-lift';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '懸停抬升',   params: [{ key: 'lift', label: '抬升', min: 1, max: 12, step: 1, def: 4, unit: 'px' }], css: '.fx-hover-lift .panel,.fx-hover-lift .cell{transition:transform var(--d) cubic-bezier(.22,1,.36,1)} .fx-hover-lift .panel:hover,.fx-hover-lift .cell:hover{transform:translateY(calc(var(--p-lift,4)*-1px))}' }/*ENTRY-END*/;
