// VERI render item fx:skew-in（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'skew-in';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'narrative', label: '斜切入場',   params: [{ key: 'angle', label: '角度', min: 1, max: 8, step: 1, def: 4, unit: 'deg' }], css: '.fx-skew-in{opacity:0;transform:skewX(calc(var(--p-angle,4)*1deg)) translateY(18px)} .fx-skew-in.in{opacity:1;transform:none;transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
