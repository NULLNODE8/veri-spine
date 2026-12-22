// VERI render item fx:border-glow（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'border-glow';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'邊框流光', strength:2, defDuration:760, targets:['notice-bar','coupon-code'], source:'fxliba:border-glow 精選待晉升＋Calibration代工任務包027回交＋QA小修通過', wire:'glow-once',
  params:[{key:'arc',label:'光點弧長',min:8,max:32,step:2,def:18,unit:'%'}],
  css:'.fx-border-glow .fx-glow-host{position:relative} .fx-border-glow .fx-glow-svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:var(--accent);stroke-width:1;pointer-events:none} .fx-border-glow .fx-glow-rect{stroke-dasharray:100 0;stroke-dashoffset:0} .fx-border-glow .fx-glow-host.fx-glow-play .fx-glow-rect{stroke-dasharray:var(--p-arc,18) calc(100 - var(--p-arc,18));stroke-dashoffset:100;animation:fx-border-sweep var(--d) linear 1 forwards} @keyframes fx-border-sweep{to{stroke-dashoffset:0}} .fx-border-glow button{transition:transform 140ms cubic-bezier(.2,0,0,1)} .fx-border-glow button:active{transform:scale(.97)} @media(prefers-reduced-motion:reduce){.fx-border-glow .fx-glow-host.fx-glow-play .fx-glow-rect{animation:none;stroke-dasharray:100 0;stroke-dashoffset:0}}' }/*ENTRY-END*/;
