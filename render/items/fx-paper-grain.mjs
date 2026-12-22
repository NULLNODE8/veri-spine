// VERI render item fx:paper-grain（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'paper-grain';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'紙紋噪點', strength:1, defDuration:200, source:'fxliba:paper-grain 核心候選（靜態材質）',
    params:[{key:'alpha',label:'噪點',min:2,max:12,step:1,def:5,unit:'%'}],
    css:'.fx-paper-grain{position:relative} .fx-paper-grain::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:calc(var(--p-alpha,5)/100);background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence baseFrequency=%27.9%27/%3E%3C/filter%3E%3Crect width=%27120%27 height=%27120%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")}' }/*ENTRY-END*/;
