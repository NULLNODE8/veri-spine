// VERI render item fx:rotate-in（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'rotate-in';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'narrative', label: '旋轉入場',   params: [{ key: 'angle', label: '角度', min: 1, max: 10, step: 1, def: 5, unit: 'deg' }], css: '.fx-rotate-in{opacity:0;transform:rotate(calc(var(--p-angle,5)*-1deg)) translateY(16px)} .fx-rotate-in.in{opacity:1;transform:none;transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
