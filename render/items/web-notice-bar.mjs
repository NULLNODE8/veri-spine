// VERI render item web:notice-bar（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'notice-bar';
export const entry =
/*ENTRY-BEGIN*/{
    label: '公告條', variants: ['standard', 'dark'], slots: ['text', 'linkText', 'linkPage', 'frequency'],
    defaults: {"frequency":"daily","linkPage":"","linkText":"看出貨公告","text":"年末group-buy到 12/28 23:59 截止，1/5 起依序出貨，滿 NT$1,500 免運。"},
    render: (s, x) => `<section class="sec notice-bar" id="${s.id}" data-wfs-notice data-frequency="${esc(x.frequency || 'daily')}">`
      + `<p class="notice-text">${esc(x.text)}`
      + (x.linkPage ? ` <a class="notice-link" href="${esc(x.linkPage)}.html">${esc(x.linkText || '看詳情')}</a>` : '')
      + `</p><button type="button" class="notice-close" data-wfs-notice-close aria-label="關閉公告">✕</button></section>`
  }/*ENTRY-END*/;
