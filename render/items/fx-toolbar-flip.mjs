// VERI render item fx:toolbar-flip（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'toolbar-flip';
export const entry =
/*ENTRY-BEGIN*/{ kind:'ui', label:'工具列方向收合', strength:1, defDuration:240, source:'fxliba:toolbar-flip 核心候選（dirAcc門檻）', wire:'toolbar',
    css:'.fx-toolbar-flip .sidebar-nav,.fx-toolbar-flip .toc,.fx-toolbar-flip .notify-panel{clip-path:inset(0 0 0 0);transition:clip-path var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)} .fx-toolbar-flip.fx-collapsed .sidebar-nav,.fx-toolbar-flip.fx-collapsed .toc,.fx-toolbar-flip.fx-collapsed .notify-panel{clip-path:inset(0 0 100% 0);transform:translateY(-8px);pointer-events:none}' }/*ENTRY-END*/;
