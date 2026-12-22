// VERI render item fx:fallback-reveal（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'fallback-reveal';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'容錯色塊揭曉', strength:2, defDuration:240, source:'fxliba:fallback-reveal 核心候選（onload淡入/onerror移除）', wire:'img-fallback',
    css:'.fx-fallback-reveal .tile,.fx-fallback-reveal .work-img,.fx-fallback-reveal figure{background:linear-gradient(160deg,var(--structure),var(--ink))} .fx-fallback-reveal img{opacity:0;transition:opacity var(--d) cubic-bezier(.22,1,.36,1)} .fx-fallback-reveal img.fx-img-ok{opacity:1}' }/*ENTRY-END*/;
