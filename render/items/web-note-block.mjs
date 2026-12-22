// VERI render item web:note-block（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'note-block';
export const entry =
/*ENTRY-BEGIN*/{
    label: '註記 note', variants: ['tint', 'quiet'], slots: ['label', 'body'],
    defaults: {"body":"本團商品限量，售完不補；下單後請於三日內完成匯款並填寫帳號末五碼，organizer核銷完成後訂單才成立，逾期未填將自動取消並釋出名額給候補，候補依登記順序遞補並以電子郵件通知。","label":"提醒"},
    render: (s, x) => `<section class="sec note-block" id="${s.id}"><p class="note note-standalone"><b class="note-label">${esc(x.label)}</b>${esc(x.body)}</p></section>`
  }/*ENTRY-END*/;
