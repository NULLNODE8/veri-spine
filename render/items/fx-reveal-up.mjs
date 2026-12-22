// VERI render item fx:reveal-up（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'reveal-up';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '捲入浮現',   params: [{ key: 'distance', label: '距離', min: 4, max: 48, step: 2, def: 14, unit: 'px' }], css: '.fx-reveal-up{opacity:0;transform:translateY(calc(var(--p-distance,14)*1px))} .fx-reveal-up.in{opacity:1;transform:none;transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
