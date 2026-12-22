// VERI render item fx:marquee-once（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'marquee-once';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'narrative', label: '跑馬一次',   params: [{ key: 'distance', label: '距離', min: 20, max: 120, step: 10, def: 60, unit: 'px' }], css: '.fx-marquee-once h2{transform:translateX(calc(var(--p-distance,60)*-1px));opacity:0} .fx-marquee-once.in h2{transform:none;opacity:1;transition:transform var(--d) cubic-bezier(.22,1,.36,1),opacity var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
