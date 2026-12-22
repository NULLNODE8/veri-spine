// VERI render item fx:glass-edge-light（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'glass-edge-light';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'玻璃邊緣光', strength:2, defDuration:200, source:'fxliba:glass-edge-light 核心候選（blur≤6紅線）',
    params:[{key:'band',label:'邊緣帶',min:1,max:5,step:1,def:3,unit:'px'}],
    css:'.fx-glass-edge-light .panel,.fx-glass-edge-light .wfs-dialog,.fx-glass-edge-light .sidebar-nav,.fx-glass-edge-light .notify-panel{position:relative;box-shadow:inset 0 calc(var(--p-band,3)*1px) 0 rgba(255,255,255,.62),inset calc(var(--p-band,3)*1px) 0 0 rgba(255,255,255,.28);backdrop-filter:blur(4px) saturate(1.3);transition:box-shadow var(--d) cubic-bezier(.22,1,.36,1)} .fx-glass-edge-light .panel:hover,.fx-glass-edge-light .wfs-dialog:hover{box-shadow:inset 0 calc(var(--p-band,3)*1px) 0 rgba(255,255,255,.85),inset calc(var(--p-band,3)*1px) 0 0 rgba(255,255,255,.4)} @media(max-width:640px){.fx-glass-edge-light .panel,.fx-glass-edge-light .wfs-dialog,.fx-glass-edge-light .sidebar-nav,.fx-glass-edge-light .notify-panel{backdrop-filter:none}}' }/*ENTRY-END*/;
