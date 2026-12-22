// VERI render item fx:bubble-enter（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'bubble-enter';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'泡泡級聯進場', strength:1, defDuration:220, source:'fxliba:bubble-enter 精選待晉升＋Calibration代工任務包010回交＋QA小修通過', wire:'bubble-enter', targets:['support-chat','guestbook-wall'],
  params:[{key:'stagger',label:'級聯間隔',min:0,max:120,step:10,def:60,unit:'ms'},{key:'distance',label:'上浮距離',min:0,max:24,step:2,def:8,unit:'px'}],
  css:'.fx-bubble-enter.in .support-msg,.fx-bubble-enter.in .guest-msg{animation:fx-bubble-in var(--d) cubic-bezier(.2,0,0,1) both;animation-delay:calc(var(--fx-i,0)*var(--p-stagger,60)*1ms)} .fx-bubble-enter .fx-bubble-new{animation:fx-bubble-in var(--d) cubic-bezier(.2,0,0,1) both} @keyframes fx-bubble-in{from{opacity:0;transform:translateY(calc(var(--p-distance,8)*1px))}to{opacity:1;transform:none}} .fx-bubble-enter button:active{transition-duration:140ms}' }/*ENTRY-END*/;
