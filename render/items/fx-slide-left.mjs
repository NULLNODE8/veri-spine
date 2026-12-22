// VERI render item fx:slide-left（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'slide-left';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '左滑入',     params: [{ key: 'distance', label: '距離', min: 8, max: 80, step: 4, def: 36, unit: 'px' }], css: '.fx-slide-left{opacity:0;transform:translateX(calc(var(--p-distance,36)*1px))} .fx-slide-left.in{opacity:1;transform:none;transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
