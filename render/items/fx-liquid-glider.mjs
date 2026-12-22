// VERI render item fx:liquid-glider（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'liquid-glider';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'ui',        label: '滑動指示',   css: '.fx-liquid-glider .row{position:relative} .fx-liquid-glider .row::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--structure);transform:scaleY(0);transition:transform var(--d) cubic-bezier(.22,1,.36,1)} .fx-liquid-glider .row:hover::before{transform:scaleY(1)}' }/*ENTRY-END*/;
