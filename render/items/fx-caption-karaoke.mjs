// VERI render item fx:caption-karaoke（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'caption-karaoke';
export const entry =
/*ENTRY-BEGIN*/{ kind:'narrative', label:'圖說逐詞點亮', strength:2, defDuration:600, source:'fxliba:caption-karaoke 核心候選（每詞140ms）', wire:'caption',
    params:[{key:'interval',label:'每詞間隔',min:80,max:240,step:10,def:140,unit:'ms'}],
    css:'.fx-caption-karaoke{--fx-caption-interval:var(--p-interval,140)} .fx-caption-karaoke .fx-karaoke span{opacity:.25;transition:opacity 240ms cubic-bezier(.22,1,.36,1)} .fx-caption-karaoke .fx-karaoke span.fx-lit{opacity:1}' }/*ENTRY-END*/;
