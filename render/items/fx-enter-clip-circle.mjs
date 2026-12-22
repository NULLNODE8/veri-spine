// VERI render item fx:enter-clip-circle（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'enter-clip-circle';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'圓形裁切進場', strength:2, defDuration:560, source:'fxliba:enter-clip-circle 核心候選',
    params:[{key:'origin',label:'圓心X',min:0,max:100,step:5,def:50,unit:'%'}],
    css:'.fx-enter-clip-circle{clip-path:circle(0% at calc(var(--p-origin,50)*1%) 50%)} .fx-enter-clip-circle.in{clip-path:circle(120% at calc(var(--p-origin,50)*1%) 50%);transition:clip-path var(--d) cubic-bezier(.22,1,.36,1)}' }/*ENTRY-END*/;
