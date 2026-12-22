// VERI render item fx:press-feedback（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'press-feedback';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '按壓回饋',   params: [{ key: 'scale', label: '按壓縮放', min: 90, max: 99, step: 1, def: 97, unit: '%' }], css: '.fx-press-feedback button:active{transform:scale(calc(var(--p-scale,97)/100))} .fx-press-feedback button{transition:transform var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
