// VERI render item fx:overscroll-rubber（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'overscroll-rubber';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'橡皮筋過捲', strength:2, defDuration:220, source:'fxliba:overscroll-rubber 精選待晉升＋Calibration代工任務包016回交＋QA小修通過', wire:'overscroll-rubber', targets:['carousel','gallery-grid','recent-viewed'],
    params:[{key:'stretch',label:'最大拉伸',min:24,max:96,step:4,def:64,unit:'px'},{key:'damping',label:'阻尼',min:10,max:60,step:5,def:35,unit:'%'}],
    css:'.fx-overscroll-rubber{--fx-rubber-ms:var(--d);--fx-rubber-stretch:var(--p-stretch,64);--fx-rubber-damping:var(--p-damping,35)} .fx-overscroll-rubber .carousel-viewport,.fx-overscroll-rubber .tiles,.fx-overscroll-rubber .recent-list{transition:transform var(--d) cubic-bezier(.2,0,0,1);touch-action:pan-y;overscroll-behavior-x:contain;cursor:grab} .fx-overscroll-rubber.fx-rubber-dragging .carousel-viewport,.fx-overscroll-rubber.fx-rubber-dragging .tiles,.fx-overscroll-rubber.fx-rubber-dragging .recent-list{transition:none;cursor:grabbing} .fx-overscroll-rubber .fx-rubber-status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}' }/*ENTRY-END*/;
