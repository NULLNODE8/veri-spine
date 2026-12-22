// VERI render item web:notification-center（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'notification-center';
export const entry =
/*ENTRY-BEGIN*/{
    label: '通知中心', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"body":"12/21 15:40 桃園倉出貨，預計 12/23 送達；送達前簡訊通知，不在家可改超商取貨。","category":"訂單","linkPage":"","read":"no","time":"2026-12-21 15:40","title":"訂單已出貨・湖青帆布袋"},{"body":"滿 NT$1,000 免運券剩 4 天；帆布袋加筆記本剛好 NT$1,000，結帳自動折抵。","category":"優惠","linkPage":"","read":"no","time":"2026-12-21 09:00","title":"免運券 12/25 到期"},{"body":"石灰馬克杯退貨退款已退回原付款方式，銀行入帳約 3–5 個工作天。","category":"訂單","linkPage":"","read":"yes","time":"2026-12-20 18:00","title":"退款已入帳 NT$450"},{"body":"12/25–12/31 迪化店延長至 22:00，1/1 休假一日；線上客服照常 09:00–18:00。","category":"門市","linkPage":"","read":"yes","time":"2026-12-19 10:00","title":"門市年末營業時間"}],"note":"未讀有標記，可只看未讀或全部標為已讀；已讀狀態只存在本機。最重要的先看：包裹明天到。","title":"通知・2 則未讀"},
    render: (s, x) => `<section class="sec notify-sec" id="${s.id}" data-wfs-notify>`
      + `<div class="notify-head"><h2>${esc(x.title)}</h2>`
      + `<button type="button" class="notify-bell" aria-expanded="true" aria-controls="${s.id}-panel">通知 <span class="notify-badge"></span></button></div>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="notify-panel" id="${s.id}-panel"><p class="notify-bar">`
      + `<button type="button" class="notify-unread-only" aria-pressed="false">只看未讀</button>`
      + `<button type="button" class="notify-read-all">全部標為已讀</button>`
      + `<span class="notify-count" role="status" aria-live="polite"></span></p>`
      + `<ul class="notify-list">${list(x.items, (it, i) => `<li class="notify-item" data-index="${i}" data-read="${esc(it.read || 'no')}">`
          + `<span class="notify-dot" aria-hidden="true"></span><div class="notify-body"><b>${esc(it.title)}</b>`
          + `<span class="filter-meta">${esc(it.category)}・${esc(it.time)}</span><p>${esc(it.body)}</p>`
          + (it.linkPage ? `<a href="${esc(it.linkPage)}.html">查看</a>` : '') + `</div>`
          + `<button type="button" class="notify-toggle-read">${it.read === 'yes' ? '標為未讀' : '標為已讀'}</button></li>`)}</ul>`
      + `<p class="empty notify-empty" hidden>沒有未讀通知，全部看完了。</p></div></section>`
  }/*ENTRY-END*/;
