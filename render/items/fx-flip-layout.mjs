// VERI render item fx:flip-layout（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'flip-layout';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'FLIP 版面重排', strength:2, defDuration:220, source:'fxliba:flip-layout 精選待晉升＋Calibration代工任務包015回交＋QA小修通過', wire:'flip-layout', targets:['filter-sidebar','shop-grid','gallery-grid'],
    params:[{key:'cap',label:'同時動畫上限',min:6,max:48,step:2,def:24,unit:'件'}],
    css:'.fx-flip-layout{--fx-flip-ms:var(--d);--fx-flip-cap:var(--p-cap,24)} .fx-flip-layout .filter-card,.fx-flip-layout .shop-card{position:relative} .fx-flip-layout .filter-clear{transition:transform var(--d) cubic-bezier(.22,1,.36,1)} .fx-flip-layout .filter-clear:active{transform:scale(.97);transition-duration:140ms}' }/*ENTRY-END*/;
