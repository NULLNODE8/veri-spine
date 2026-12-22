// VERI render item fx:shared-element（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'shared-element';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'跨頁共享元素', strength:3, defDuration:520, source:'fxliba:shared-element 核心候選（view-transition-name=wfs-shared-<區塊id>，跨頁同 id 區塊 morph）', wire:'view-transition-name',
    css:'.fx-shared-element{view-transition-class:wfs-shared} ::view-transition-group(.wfs-shared){animation-duration:var(--d);animation-timing-function:cubic-bezier(.65,0,.35,1)}' }/*ENTRY-END*/;
