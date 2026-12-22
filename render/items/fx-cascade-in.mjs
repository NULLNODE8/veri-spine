// VERI render item fx:cascade-in（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'cascade-in';
export const entry =
/*ENTRY-BEGIN*/{ kind: 'narrative', label: '級聯進場',   css: '.fx-cascade-in>*{opacity:0;transform:translateY(16px)} .fx-cascade-in.in>*{opacity:1;transform:none;transition:opacity var(--d) cubic-bezier(.22,1,.36,1),transform var(--d) cubic-bezier(.22,1,.36,1)} .fx-cascade-in.in>*:nth-child(2){transition-delay:70ms} .fx-cascade-in.in>*:nth-child(3){transition-delay:140ms} .fx-cascade-in.in>*:nth-child(4){transition-delay:210ms}' }/*ENTRY-END*/;
