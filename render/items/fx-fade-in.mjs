// VERI render item fx:fade-in（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'fade-in';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '淡入',       params: [{ key: 'from', label: '起始透明', min: 0, max: 80, step: 5, def: 0, unit: '%' }], css: '.fx-fade-in{opacity:calc(var(--p-from,0)/100)} .fx-fade-in.in{opacity:1;transition:opacity var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
