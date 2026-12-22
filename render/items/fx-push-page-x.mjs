// VERI render item fx:push-page-x（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'push-page-x';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'跨頁推頁轉場', strength:3, defDuration:420, source:'fxliba:push-page-x 核心候選（新頁自側推入、舊頁退 24%，專案轉場層執行）', wire:'transition-push',
    params:[{key:'dir',label:'方向（1 推入／-1 反推）',min:-1,max:1,step:2,def:1,unit:''}],
    css:'.fx-push-page-x{--wfs-push-dir:var(--p-dir,1)}' }/*ENTRY-END*/;
