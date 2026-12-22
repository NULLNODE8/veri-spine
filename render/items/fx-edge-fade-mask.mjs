// VERI render item fx:edge-fade-mask（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'edge-fade-mask';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'邊緣霧化遮罩', strength:2, defDuration:200, source:'fxliba:edge-fade-mask 核心候選',
    params:[{key:'fade',label:'霧化帶',min:12,max:72,step:4,def:36,unit:'px'}],
    css:'.fx-edge-fade-mask .tiles,.fx-edge-fade-mask .carousel-viewport,.fx-edge-fade-mask .filter-list,.fx-edge-fade-mask .toc{-webkit-mask-image:linear-gradient(90deg,transparent,#000 calc(var(--p-fade,36)*1px),#000 calc(100% - calc(var(--p-fade,36)*1px)),transparent);mask-image:linear-gradient(90deg,transparent,#000 calc(var(--p-fade,36)*1px),#000 calc(100% - calc(var(--p-fade,36)*1px)),transparent)}' }/*ENTRY-END*/;
