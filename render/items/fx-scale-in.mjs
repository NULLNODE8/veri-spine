// VERI render item fx:scale-in（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'scale-in';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '縮放入場',   params: [{ key: 'from', label: '起始縮放', min: 80, max: 99, step: 1, def: 94, unit: '%' }], css: '.fx-scale-in{opacity:0;transform:scale(calc(var(--p-from,94)/100))} .fx-scale-in.in{opacity:1;transform:none;transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
