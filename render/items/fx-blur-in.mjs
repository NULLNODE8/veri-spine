// VERI render item fx:blur-in（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'blur-in';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '模糊入場',   params: [{ key: 'blur', label: '模糊', min: 1, max: 6, step: 1, def: 4, unit: 'px' }], css: '.fx-blur-in{opacity:0;filter:blur(calc(var(--p-blur,4)*1px))} .fx-blur-in.in{opacity:1;filter:none;transition:opacity var(--d) cubic-bezier(.22,1,.36,1),filter var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
