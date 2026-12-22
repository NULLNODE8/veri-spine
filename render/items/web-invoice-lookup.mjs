// VERI render item web:invoice-lookup（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'invoice-lookup';
export const entry =
/*ENTRY-BEGIN*/{
    label: '發票收據查詢', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'endpoint', 'items'],
    defaults: {"endpoint":"","items":[{"amount":1000,"date":"2026-12-01","no":"AB12345678","status":"issued"},{"amount":450,"date":"2026-11-15","no":"AB87654321","status":"won"},{"amount":320,"date":"2026-10-20","no":"CD11223344","status":"void"}],"note":"示範發票資料：出貨前接真實發票系統，勿公開他人發票資訊。中獎發票會在通知中心提醒領獎期限。","title":"發票查詢・最近三筆"},
    render: (s, x) => `<section class="sec invoice-sec" id="${s.id}" data-wfs-invoice data-endpoint="${esc(x.endpoint || '')}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<form class="invoice-form" naminglidate>`
      + `<label class="bcal-label"><span>發票號碼</span><input class="invoice-no" type="text" placeholder="AB12345678" autocomplete="off"></label>`
      + `<label class="bcal-label"><span>開立日期</span><input class="invoice-date" type="date"></label>`
      + `<button type="submit" class="cta cta-inline">查詢</button></form>`
      + `<div class="invoice-result" hidden></div>`
      + `<p class="invoice-status note" role="status" aria-live="polite">${x.endpoint ? '輸入發票號碼與日期查詢。' : '示範模式：只查本頁示範資料，不連財政部。'}示範號碼 AB12345678（2026-12-01）。</p>`
      + `<script type="application/json" class="invoice-data">${JSON.stringify(x.items ?? []).replace(/</g, '\\u003c')}</script></section>`
  }/*ENTRY-END*/;
