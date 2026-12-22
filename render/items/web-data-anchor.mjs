// VERI render item web:data-anchor（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'data-anchor';
export const entry =
/*ENTRY-BEGIN*/{
    label: '數據錨點', variants: ['standard', 'center'], slots: ['value', 'label', 'note'],
    defaults: {"label":"客人自助下單完成率","note":"2026 年 11 月共 1,284 筆訂單，多數客人不用私訊就能完成下單與填末五碼。","value":"92%"},
    render: (s, x) => `<section class="sec anchor" id="${s.id}"><div class="anchor-value">${esc(x.value)}</div><p class="anchor-label">${esc(x.label)}</p><p class="anchor-note">${esc(x.note)}</p></section>`
  }/*ENTRY-END*/;
