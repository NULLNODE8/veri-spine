// VERI render item web:marquee-notice（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'marquee-notice';
export const entry =
/*ENTRY-BEGIN*/{
    label: '跑馬燈公告', variants: ['standard', 'dark'], slots: ['title', 'note', 'durationSec', 'items'],
    defaults: { title: '最新公告', note: '預設靜止可橫捲閱讀，按播放才跑一遍；減少動態偏好時不播放。', durationSec: 24, items: [
      { text: '年末出貨時間調整：12/25 前下單年前送達', linkPage: '' },
      { text: '會員日滿千免運，折扣碼見優惠券區塊', linkPage: '' },
      { text: '門市營業時間延長至晚上十點', linkPage: '' }] },
    render: (s, x) => `<section class="sec marquee-sec${s.variant === 'dark' ? ' marquee-dark' : ''}" id="${s.id}" data-wfs-marquee style="--mq:${Number(x.durationSec ?? 24)}s">`
      + `<div class="marquee-head"><h2>${esc(x.title)}</h2>`
      + `<button type="button" class="marquee-play" aria-pressed="false">播放一遍</button></div>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="marquee-viewport"><ul class="marquee-track">${list(x.items, it =>
          `<li class="marquee-item">${it.linkPage ? `<a href="${esc(it.linkPage)}.html">${esc(it.text)}</a>` : esc(it.text)}</li>`)}</ul></div></section>`
  }/*ENTRY-END*/;
