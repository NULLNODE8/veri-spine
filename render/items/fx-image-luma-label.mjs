// VERI render item fx:image-luma-label（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'image-luma-label';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'圖片亮度自適應標籤', strength:1, defDuration:180, source:'fxliba:image-luma-label 精選待晉升＋Calibration代工任務包012回交＋QA小修通過', wire:'luma-label', targets:['hero-giant-type','gallery-grid','hotspot-image'],
  params:[{key:'alpha',label:'標籤底不透明',min:70,max:100,step:2,def:86,unit:'%'}],
  css:'.fx-image-luma-label .img-fig,.fx-image-luma-label .tile,.fx-image-luma-label .hotspot-stage{position:relative} .fx-image-luma-label .img-caption,.fx-image-luma-label .tile figcaption,.fx-image-luma-label .fx-luma-pill{position:absolute;left:12px;bottom:12px;max-width:calc(100% - 24px);padding:6px 12px;border-radius:999px;font-size:13px;line-height:1.4;transition:background-color var(--d) cubic-bezier(.2,0,0,1),color var(--d) cubic-bezier(.2,0,0,1)} .fx-image-luma-label .fx-luma-light{background:rgba(20,23,20,calc(var(--p-alpha,86)/100));color:#f7f6f2;border:1.5px solid #f7f6f2} .fx-image-luma-label .fx-luma-dark{background:rgba(247,246,242,calc((var(--p-alpha,86) + 4)/100));color:#141714;border:1.5px dashed #141714}' }/*ENTRY-END*/;
