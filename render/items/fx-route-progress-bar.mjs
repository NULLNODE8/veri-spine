// VERI render item fx:route-progress-bar（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'route-progress-bar';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'路由進度條', strength:1, defDuration:400, source:'fxliba:route-progress-bar 精選待晉升＋Calibration代工任務包009回交＋QA小修通過', wire:'route-progress', targets:['site-search'],
  params:[{key:'height',label:'條高',min:2,max:6,step:1,def:3,unit:'px'}],
  css:'.fx-route-progress-bar .fx-route-bar{position:fixed;top:0;left:0;right:0;height:calc(var(--p-height,3)*1px);background:var(--accent);transform-origin:left;transform:scaleX(0);opacity:0;visibility:hidden;z-index:70;pointer-events:none;transition:opacity 180ms cubic-bezier(.2,0,0,1),visibility 0s linear 180ms} .fx-route-progress-bar .fx-route-bar.fx-on{opacity:1;visibility:visible;transition:opacity 180ms cubic-bezier(.2,0,0,1),visibility 0s} .fx-route-progress-bar button:active{transition-duration:140ms}' }/*ENTRY-END*/;
