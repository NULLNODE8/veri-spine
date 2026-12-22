// VERI render item web:message-list（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'message-list';
export const entry =
/*ENTRY-BEGIN*/{
    label: '訊息列表', variants: ['editorial', 'bubble'], slots: ['title', 'items'],
    defaults: {"items":[{"name":"小葵","time":"09:12","text":"陶杯收到囉，釉面比照片還好看，謝謝包裝得很仔細。","status":"已讀"},{"name":"organizer","time":"09:20","text":"謝謝回報！下一團 1 月 5 日上架，會員先看。","status":"已送達"},{"name":"阿哲","time":"09:31","text":"帆布袋背了兩年車縫沒鬆，這次想再買一個送人。","status":"已讀"}],"title":"對話紀錄"},
    render: (s, x) => `<section class="sec msg-sec" id="${s.id}"><h2>${esc(x.title)}</h2><div class="msg-list">${list(x.items, it =>
      `<article class="msg-item"><p class="msg-head"><b>${esc(it.name)}</b><time>${esc(it.time)}</time><span class="msg-status">${esc(it.status)}</span></p><p class="msg-text">${esc(it.text)}</p></article>`)}</div></section>`
  }/*ENTRY-END*/;
