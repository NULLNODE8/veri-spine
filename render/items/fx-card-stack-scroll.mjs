// VERI render item fx:card-stack-scroll（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'card-stack-scroll';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'卡片堆疊捲動', strength:1, defDuration:600, source:'fxliba:card-stack-scroll 核心候選（sticky堆疊上限5）',
    params:[{key:'top',label:'堆疊頂距',min:24,max:140,step:4,def:72,unit:'px'}],
    css:'.fx-card-stack-scroll .work-card,.fx-card-stack-scroll .post-card,.fx-card-stack-scroll .review-card,.fx-card-stack-scroll .agenda-item{position:sticky;top:calc(var(--p-top,72)*1px);background:var(--surface)} .fx-card-stack-scroll .work-card:nth-child(2),.fx-card-stack-scroll .post-card:nth-child(2){top:calc(var(--p-top,72)*1px + 14px);transform:scale(.98)} .fx-card-stack-scroll .work-card:nth-child(3),.fx-card-stack-scroll .post-card:nth-child(3){top:calc(var(--p-top,72)*1px + 28px);transform:scale(.96)} .fx-card-stack-scroll .work-card:nth-child(4),.fx-card-stack-scroll .post-card:nth-child(4){top:calc(var(--p-top,72)*1px + 42px);transform:scale(.94)} .fx-card-stack-scroll .work-card:nth-child(n+5),.fx-card-stack-scroll .post-card:nth-child(n+5){top:calc(var(--p-top,72)*1px + 56px);transform:scale(.94)}' }/*ENTRY-END*/;
