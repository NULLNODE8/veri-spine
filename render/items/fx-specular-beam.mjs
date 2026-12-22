// VERI render item fx:specular-beam（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'specular-beam';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'鏡面光束跟隨', strength:1, defDuration:200, source:'fxliba:specular-beam 核心候選（指數阻尼τ70ms）', wire:'specular',
    params:[{key:'beam',label:'光束寬',min:48,max:160,step:8,def:96,unit:'px'}],
    css:'.fx-specular-beam{position:relative;overflow:hidden} .fx-specular-beam .fx-beam{position:absolute;top:0;left:0;width:calc(var(--p-beam,96)*1px);height:2px;pointer-events:none;opacity:0;background:radial-gradient(closest-side,rgba(255,255,255,.8),transparent);transition:opacity var(--d) cubic-bezier(.22,1,.36,1)} .fx-specular-beam.fx-beam-on .fx-beam{opacity:1}' }/*ENTRY-END*/;
