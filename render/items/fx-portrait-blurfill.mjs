// VERI render item fx:portrait-blurfill（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'portrait-blurfill';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'直式圖模糊填邊', strength:1, defDuration:200, source:'fxliba:portrait-blurfill 核心候選（blur26收至紅線6）', wire:'blurfill',
    params:[{key:'blur',label:'填邊模糊',min:2,max:6,step:1,def:6,unit:'px'}],
    css:'.fx-portrait-blurfill .tile,.fx-portrait-blurfill figure{position:relative;overflow:hidden} .fx-portrait-blurfill .fx-blurfill-bg{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(calc(var(--p-blur,6)*1px)) brightness(.42);transform:scale(1.12)} .fx-portrait-blurfill img{position:relative;object-fit:contain}' }/*ENTRY-END*/;
