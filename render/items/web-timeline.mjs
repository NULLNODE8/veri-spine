// VERI render item web:timeline（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'timeline';
export const entry =
/*ENTRY-BEGIN*/{
    label: '時間軸', slots: ['title', 'events'],
    defaults: {"events":[{"text":"group-buy，開放下單","time":"12/21"},{"text":"截止，額滿提前關團","time":"12/28 23:59"},{"text":"末五碼核銷完成，寄出訂單成立通知","time":"12/30"},{"text":"依訂單順序開始出貨","time":"01/05"},{"text":"全數寄出，寄到貨提醒信","time":"01/12"}],"title":"年末group-buy時程"},
    render: (s, x) => `<section class="sec timeline" id="${s.id}"><h2>${esc(x.title)}</h2><ol class="events">${list(x.events, e => `<li><time>${esc(e.time)}</time><span>${esc(e.text)}</span></li>`)}</ol></section>`
  }/*ENTRY-END*/;
