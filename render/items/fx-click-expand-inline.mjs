// VERI render item fx:click-expand-inline（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'click-expand-inline';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'行內展開詳情', strength:1, defDuration:240, source:'fxliba:click-expand-inline 核心候選（300ms收至240）', wire:'expand',
    css:'.fx-click-expand-inline .fx-expand-body{display:grid;grid-template-rows:1fr} .fx-click-expand-inline .fx-expand-body>div{overflow:hidden;min-height:0} .fx-click-expand-inline details[open] .fx-expand-body{animation:fx-expand var(--d) cubic-bezier(.22,1,.36,1) 1} @keyframes fx-expand{from{grid-template-rows:0fr;opacity:0}to{grid-template-rows:1fr;opacity:1}} .fx-click-expand-inline summary{cursor:pointer}' }/*ENTRY-END*/;
