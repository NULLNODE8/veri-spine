// VERI render item fx:skeleton-screen（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'skeleton-screen';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'骨架屏光澤', strength:1, defDuration:600, source:'fxliba:skeleton-screen 核心候選（光澤兩遍即停）',
    params:[{key:'shine',label:'光澤',min:20,max:80,step:5,def:55,unit:'%'}],
    css:'.fx-skeleton-screen .shop-card,.fx-skeleton-screen .post-card,.fx-skeleton-screen .tile,.fx-skeleton-screen .panel{position:relative;overflow:hidden} .fx-skeleton-screen.in .shop-card::after,.fx-skeleton-screen.in .post-card::after,.fx-skeleton-screen.in .tile::after,.fx-skeleton-screen.in .panel::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,calc(var(--p-shine,55)/100)) 50%,transparent 70%);transform:translateX(-110%);animation:fx-skel-shine calc(var(--d)*.92) ease-in-out 2} @keyframes fx-skel-shine{to{transform:translateX(110%)}}' }/*ENTRY-END*/;
