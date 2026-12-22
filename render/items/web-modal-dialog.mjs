// VERI render item web:modal-dialog（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'modal-dialog';
export const entry =
/*ENTRY-BEGIN*/{
    label: '彈窗公告', slots: ['title', 'body', 'cta', 'closeText', 'frequency', 'delaySec'],
    defaults: {"body":"12/31 三間門市提前至 17:00 打烊，1/1 全店公休，1/2 起恢復正常營業。線上group-buy不受影響，照常下單。","closeText":"知道了","cta":"查看營業時間","delaySec":1,"frequency":"once","title":"年末營業時間調整"},
    render: (s, x) => `<section class="sec modal-sec" id="${s.id}" data-wfs-modal data-frequency="${esc(x.frequency || 'once')}" data-delay="${Number(x.delaySec) || 0}">`
      + `<h2>${esc(x.title)}</h2><p class="note">${esc(x.body)}</p>`
      + `<p><button type="button" class="cta cta-inline" data-wfs-modal-open>${esc(x.cta)}</button></p>`
      + `<dialog class="wfs-dialog" data-wfs-dialog aria-labelledby="${s.id}-dlg-title">`
      + `<h2 id="${s.id}-dlg-title">${esc(x.title)}</h2><p>${esc(x.body)}</p>`
      + `<form method="dialog"><button class="cta cta-inline" data-wfs-modal-close>${esc(x.closeText || '知道了')}</button></form>`
      + `</dialog></section>`
  }/*ENTRY-END*/;
