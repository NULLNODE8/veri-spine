// VERI render item web:points-redeem（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'points-redeem';
export const entry =
/*ENTRY-BEGIN*/{
    label: '積分兌換', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'points', 'endpoint', 'items'],
    defaults: {"endpoint":"","items":[{"category":"優惠券","cost":300,"detail":"單筆訂單免運費，兌換後 30 天內使用","name":"免運券","status":"available","stock":20},{"category":"優惠券","cost":800,"detail":"滿 NT$1,000 折 NT$100，可與免運併用","name":"折價 100 元","status":"available","stock":5},{"category":"實體禮","cost":1500,"detail":"湖青帆布袋限定色，門市自取或隨單寄出；你還差 220 點","name":"限定帆布袋","status":"available","stock":3},{"category":"實體禮","cost":600,"detail":"2027 桌曆已全數兌換完畢，明年 11 月再開放","name":"年度桌曆","status":"soldout","stock":0}],"note":"示範點數與獎品：出貨前接真實會員點數與庫存。點數 2027/06/30 到期，先換先用。","points":1280,"title":"積分兌換・你有 1,280 點"},
    render: (s, x) => `<section class="sec redeem-sec" id="${s.id}" data-wfs-redeem data-endpoint="${esc(x.endpoint || '')}" data-points="${Number(x.points ?? 0)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="redeem-balance">目前點數 <b class="redeem-points">${Number(x.points ?? 0).toLocaleString('zh-TW')}</b> 點</p>`
      + `<ul class="redeem-grid">${list(x.items, it =>
          `<li class="redeem-item is-${esc(it.status)}" data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + it.detail + ' ' + it.category)}">`
          + `<b>${esc(it.name)}</b><span class="filter-meta">${esc(it.category)}</span><p>${esc(it.detail)}</p>`
          + `<span class="redeem-cost">${Number(it.cost).toLocaleString('zh-TW')} 點</span>`
          + `<span class="filter-meta">${it.status === 'soldout' || Number(it.stock) <= 0 ? '已兌換完' : '剩 ' + Number(it.stock) + ' 份'}</span>`
          + `<button type="button" class="redeem-btn" data-name="${esc(it.name)}" data-cost="${Number(it.cost)}"${it.status === 'soldout' || Number(it.stock) <= 0 ? ' disabled' : ''}>兌換</button></li>`)}</ul>`
      + `<p class="redeem-status note" role="status" aria-live="polite">${x.endpoint ? '' : '示範模式：兌換只在本機扣點，不真的發獎。'}</p></section>`
  }/*ENTRY-END*/;
