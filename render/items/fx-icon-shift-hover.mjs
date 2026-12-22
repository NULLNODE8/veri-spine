// VERI render item fx:icon-shift-hover（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'icon-shift-hover';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'圖示位移懸停', strength:1, defDuration:200, source:'fxliba:icon-shift-hover 核心候選', wire:'icon-shift',
    params:[{key:'shift',label:'位移',min:2,max:10,step:1,def:4,unit:'px'}],
    css:'.fx-icon-shift-hover .fx-arrow{display:inline-block;margin-left:6px;transition:transform var(--d) cubic-bezier(.22,1,.36,1)} .fx-icon-shift-hover a:hover .fx-arrow,.fx-icon-shift-hover a:focus-visible .fx-arrow,.fx-icon-shift-hover button:hover .fx-arrow,.fx-icon-shift-hover .work-card:hover .fx-arrow,.fx-icon-shift-hover .post-card:hover .fx-arrow{transform:translateX(calc(var(--p-shift,4)*1px))}' }/*ENTRY-END*/;
