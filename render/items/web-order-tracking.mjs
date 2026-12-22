// VERI render item web:order-tracking（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'order-tracking';
export const entry =
/*ENTRY-BEGIN*/{
    label: '訂單追蹤時間軸', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'orderNo', 'carrier', 'eta', 'items'],
    defaults: {"carrier":"示範物流","eta":"2026-12-23","items":[{"label":"訂單成立・已付款 NT$1,000","place":"網站","status":"done","time":"2026-12-21 09:12"},{"label":"倉庫出貨","place":"桃園倉","status":"done","time":"2026-12-21 15:40"},{"label":"運送中・預計 12/23 送達","place":"台北轉運站","status":"current","time":"2026-12-21 20:05"},{"label":"送達・簽收後 7 天內可退換","place":"台北市信義區（收件地址）","status":"pending","time":""}],"note":"物流狀態示範值，出貨前接真實貨態來源並更新時間。卡住找客服：週一至週五 09:00–18:00，附訂單編號最快。","orderNo":"DEMO-20261221-001","title":"訂單追蹤・湖青帆布袋等 2 件"},
    render: (s, x) => `<section class="sec tracking-sec" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="tracking-meta"><span>訂單編號 <b>${esc(x.orderNo)}</b></span>`
      + (x.carrier ? `<span>物流 ${esc(x.carrier)}</span>` : '')
      + (x.eta ? `<span>預計送達 ${esc(x.eta)}</span>` : '') + `</p>`
      + `<ol class="tracking-list">${list(x.items, it =>
          `<li class="tracking-item is-${esc(it.status)}"${it.status === 'current' ? ' aria-current="step"' : ''}>`
          + `<span class="tracking-dot" aria-hidden="true"></span><div class="tracking-body">`
          + `<b>${esc(it.label)}</b><span class="filter-meta">${[it.time, it.place].filter(Boolean).map(esc).join('・')}</span>`
          + `<span class="tracking-state">${it.status === 'done' ? '已完成' : it.status === 'current' ? '進行中' : '待處理'}</span>`
          + `</div></li>`)}</ol></section>`
  }/*ENTRY-END*/;
