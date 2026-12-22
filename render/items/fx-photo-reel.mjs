// VERI render item fx:photo-reel（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'photo-reel';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'橫向照片帶', strength:2, defDuration:200, source:'fxliba:photo-reel 核心候選（scroll-snap proximity）',
    params:[{key:'peek',label:'卡寬',min:48,max:92,step:2,def:72,unit:'%'}],
    css:'.fx-photo-reel .tiles{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:8px;-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent);mask-image:linear-gradient(90deg,#000 92%,transparent)} .fx-photo-reel .tile{flex:0 0 calc(var(--p-peek,72)*1%);scroll-snap-align:start} @media(prefers-reduced-motion:reduce){.fx-photo-reel .tiles{scroll-snap-type:none}}' }/*ENTRY-END*/;
