// VERI render item fx:focus-ring-travel（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'focus-ring-travel';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'焦點環移動', strength:1, defDuration:200, source:'fxliba:focus-ring-travel 核心候選（FLIP滑動）', wire:'focus-ring',
    css:'.fx-focus-ring-travel{position:relative} .fx-focus-ring-travel .fx-focus-ring{position:absolute;left:0;top:0;border:2px solid var(--accent);border-radius:12px;opacity:0;pointer-events:none;transition:transform var(--d) cubic-bezier(.22,1,.36,1),opacity 140ms cubic-bezier(.22,1,.36,1)} .fx-focus-ring-travel .fx-focus-ring.fx-ring-on{opacity:1}' }/*ENTRY-END*/;
