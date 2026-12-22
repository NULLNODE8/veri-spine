// VERI render item fx:parallax-slow（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'parallax-slow';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'慢層視差', strength:2, defDuration:600, source:'fxliba:parallax-slow 精選待晉升＋Calibration代工任務包008回交＋QA小修通過', wire:'scrub', scrub:true, targets:['hero-giant-type','editorial-split'],
  params:[{key:'ratio',label:'視差倍率',min:10,max:50,step:5,def:30,unit:'%'}],
  css:'.fx-parallax-slow .img-fig{overflow:hidden} .fx-parallax-slow .hero-img,.fx-parallax-slow .ed-img{transform:translate3d(0,calc((var(--scrub,.5) - .5)*400px*var(--p-ratio,30)/100),0) scale(1.15);will-change:transform} @media(max-width:640px){.fx-parallax-slow .hero-img,.fx-parallax-slow .ed-img{transform:none}} @media(prefers-reduced-motion:reduce){.fx-parallax-slow .hero-img,.fx-parallax-slow .ed-img{transform:none}}' }/*ENTRY-END*/;
