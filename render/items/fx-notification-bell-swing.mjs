// VERI render item fx:notification-bell-swing（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'notification-bell-swing';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'通知鈴鐺擺動', strength:2, defDuration:720, source:'fxliba:notification-bell-swing 核心候選', wire:'click-replay',
    params:[{key:'angle',label:'擺幅',min:6,max:24,step:1,def:17,unit:'deg'}],
    css:'.fx-notification-bell-swing .notify-bell{transform-origin:50% 12%} .fx-notification-bell-swing.in .notify-bell,.fx-notification-bell-swing.fx-on .notify-bell{animation:fx-bell-swing var(--d) ease-in-out 1} @keyframes fx-bell-swing{0%{transform:rotate(0)}14%{transform:rotate(calc(var(--p-angle,17)*1deg))}34%{transform:rotate(calc(var(--p-angle,17)*-.76deg))}54%{transform:rotate(calc(var(--p-angle,17)*.47deg))}72%{transform:rotate(calc(var(--p-angle,17)*-.24deg))}88%{transform:rotate(calc(var(--p-angle,17)*.09deg))}100%{transform:rotate(0)}} .fx-notification-bell-swing .notify-badge{display:inline-block} .fx-notification-bell-swing.fx-on .notify-badge{animation:fx-bell-badge 300ms cubic-bezier(.22,1,.36,1) 1} @keyframes fx-bell-badge{0%{transform:scale(.6)}55%{transform:scale(1.25)}100%{transform:scale(1)}}' }/*ENTRY-END*/;
