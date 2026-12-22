// VERI render item fx:long-press-ring（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'long-press-ring';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'長按進度環', strength:2, defDuration:800, source:'fxliba:long-press-ring 核心候選（蓄力時長=durationMs，上限800）', wire:'long-press',
    params:[{key:'ring',label:'環寬',min:3,max:10,step:1,def:6,unit:'px'}],
    css:'.fx-long-press-ring{--fx-longpress-ms:var(--d)} .fx-long-press-ring .cta{position:relative;touch-action:none;user-select:none} .fx-long-press-ring .cta::after{content:"";position:absolute;inset:2px;border-radius:inherit;pointer-events:none;background:conic-gradient(var(--accent) calc(var(--fx-p,0)*1turn),transparent 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - calc(var(--p-ring,6)*1px)),#000 calc(100% - calc(var(--p-ring,6)*1px - 1px)));mask:radial-gradient(farthest-side,transparent calc(100% - calc(var(--p-ring,6)*1px)),#000 calc(100% - calc(var(--p-ring,6)*1px - 1px)))} .fx-long-press-ring.fx-press .cta{transform:scale(.98)} .fx-long-press-ring.fx-done .cta{outline:2px solid var(--accent);outline-offset:2px}' }/*ENTRY-END*/;
