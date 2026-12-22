// VERI render item web:repair-tracking（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'repair-tracking';
export const entry =
/*ENTRY-BEGIN*/{
    label: '維修進度', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'repairNo', 'product', 'eta', 'items'],
    defaults: {"eta":"2026-12-28","items":[{"detail":"迪化店收件並開立維修單，附收據照片","label":"收到送修","status":"done","time":"2026-12-21 10:30"},{"detail":"拉鍊齒磨損，報價 NT$350，你已確認維修","label":"檢測報價","status":"done","time":"2026-12-22 14:00"},{"detail":"新拉鍊車縫與防潑水塗層補強，預計 12/26 完成","label":"零件更換中","status":"current","time":""},{"detail":"拉鍊開合 50 次測試與外觀檢驗","label":"品管檢驗","status":"pending","time":""},{"detail":"簡訊通知後門市取件，或宅配寄回（運費我們出）","label":"通知取件","status":"pending","time":""}],"note":"示範維修單：出貨前接真實維修系統與進度來源。報價 NT$350 已確認，修不好不收費。","product":"森林綠外套（雙向拉鍊更換，保固內）","repairNo":"R-20261221-001","title":"維修進度・森林綠外套拉鍊更換"},
    render: (s, x) => `<section class="sec repair-sec" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="tracking-meta"><span>維修單號 <b>${esc(x.repairNo)}</b></span><span>產品 <b>${esc(x.product)}</b></span>`
      + (x.eta ? `<span>預計完成 <b>${esc(x.eta)}</b></span>` : '') + `</p>`
      + `<ol class="tracking-list">${list(x.items, it =>
          `<li class="tracking-item is-${esc(it.status)}"><span class="tracking-dot" aria-hidden="true"></span>`
          + `<div class="tracking-body"><b>${esc(it.label)}</b>`
          + (it.time ? `<span class="filter-meta">${esc(it.time)}</span>` : '')
          + (it.detail ? `<span class="tracking-detail">${esc(it.detail)}</span>` : '')
          + `<span class="tracking-state">${it.status === 'done' ? '已完成' : it.status === 'current' ? '進行中' : '待處理'}</span></div></li>`)}</ol></section>`
  }/*ENTRY-END*/;
