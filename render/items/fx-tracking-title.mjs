// VERI render item fx:tracking-title（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'tracking-title';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'字距收攏標題', strength:1, defDuration:700, source:'fxliba:tracking-title 核心候選',
    params:[{key:'from',label:'起始字距',min:4,max:30,step:1,def:16,unit:'%'}],
    css:'.fx-tracking-title h1,.fx-tracking-title h2{letter-spacing:calc(var(--p-from,16)/100*1em);opacity:.45} .fx-tracking-title.in h1,.fx-tracking-title.in h2{letter-spacing:-.02em;opacity:1;transition:letter-spacing var(--d) cubic-bezier(.16,1,.3,1),opacity var(--d) cubic-bezier(.16,1,.3,1)}' }/*ENTRY-END*/;
