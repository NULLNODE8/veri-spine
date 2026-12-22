// VERI render item fx:dual-easing（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'dual-easing';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'緩動雙軌', strength:1, defDuration:200, source:'fxliba:dual-easing 核心候選（--ease-paper token）',
    css:'.fx-dual-easing{--ease-paper:cubic-bezier(.22,1,.36,1);--ease-smoother:cubic-bezier(.65,0,.35,1)} .fx-dual-easing button,.fx-dual-easing a{transition:transform var(--d) var(--ease-paper),opacity var(--d) var(--ease-paper),color var(--d) var(--ease-smoother)} .fx-dual-easing button:active{transform:scale(.97)}' }/*ENTRY-END*/;
