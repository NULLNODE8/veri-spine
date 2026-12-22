// VERI render item fx:vignette-focus（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'vignette-focus';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'暗角聚焦', strength:2, defDuration:200, source:'fxliba:vignette-focus 核心候選（overlay）',
    params:[{key:'dark',label:'暗角',min:15,max:60,step:1,def:38,unit:'%'}],
    css:'.fx-vignette-focus{position:relative} .fx-vignette-focus::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(0,0,0,calc(var(--p-dark,38)/100)) 100%);opacity:0;transition:opacity var(--d) cubic-bezier(.22,1,.36,1)} .fx-vignette-focus.in::after{opacity:1}' }/*ENTRY-END*/;
