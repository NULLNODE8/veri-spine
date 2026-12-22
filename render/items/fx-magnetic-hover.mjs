// VERI render item fx:magnetic-hover（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'magnetic-hover';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '磁吸懸停',   params: [{ key: 'pull', label: '吸附', min: 2, max: 12, step: 1, def: 5, unit: 'px' }], css: '.fx-magnetic-hover .cta{transition:transform var(--d) cubic-bezier(.22,1,.36,1)} .fx-magnetic-hover .cta:hover{transform:translateY(calc(var(--p-pull,5)*-1px)) scale(1.02)}' }/*ENTRY-END*/;
