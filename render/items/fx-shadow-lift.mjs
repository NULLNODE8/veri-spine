// VERI render item fx:shadow-lift（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'shadow-lift';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '陰影抬升',   params: [{ key: 'lift', label: '抬升', min: 2, max: 16, step: 2, def: 8, unit: 'px' }], css: '.fx-shadow-lift .panel,.fx-shadow-lift .plan,.fx-shadow-lift .tile{transition:transform var(--d) cubic-bezier(.22,1,.36,1),box-shadow var(--d) cubic-bezier(.22,1,.36,1)} .fx-shadow-lift .panel:hover,.fx-shadow-lift .plan:hover,.fx-shadow-lift .tile:hover{transform:translateY(calc(var(--p-lift,8)*-1px));box-shadow:0 16px 32px rgba(30,42,43,.16)}' }/*ENTRY-END*/;
