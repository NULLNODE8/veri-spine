// VERI render item fx:scrollspy-rail（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'scrollspy-rail';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'章節追蹤軌', strength:2, defDuration:200, source:'fxliba:scrollspy-rail 核心候選（判定線42%）', wire:'scrollspy',
    params:[{key:'line',label:'判定線',min:20,max:70,step:1,def:42,unit:'%'}],
    css:'.fx-scrollspy-rail{--fx-scrollspy-line:var(--p-line,42)} .fx-scrollspy-rail .toc a{padding-inline:10px;border-radius:8px;transition:color var(--d) cubic-bezier(.22,1,.36,1),background-color var(--d) cubic-bezier(.22,1,.36,1)} .fx-scrollspy-rail .toc a.fx-spy-on{background:color-mix(in srgb,var(--ink) 9%,var(--bg));color:var(--ink);font-weight:800} .fx-scrollspy-rail .toc a.fx-spy-on::after{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--accent);align-self:center}' }/*ENTRY-END*/;
