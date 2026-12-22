// VERI render item web:gift-card（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'gift-card';
export const entry =
/*ENTRY-BEGIN*/{
    label: '禮物卡', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'endpoint', 'items'],
    defaults: {"endpoint":"","items":[{"amount":300,"category":"電子卡","detail":"電子卡即時寄送，適合日常小禮；效期一年","name":"小小心意 NT$300"},{"amount":500,"category":"電子卡","detail":"附生日祝福卡面，可預約寄送日期；效期一年","name":"生日快樂 NT$500"},{"amount":1000,"category":"實體卡","detail":"實體卡寄送到府，附手寫卡片；滿千免運剛好用","name":"謝謝你 NT$1,000"},{"amount":3000,"category":"實體卡","detail":"企業送禮可開立統編，十張以上另有折扣；效期兩年","name":"大禮包 NT$3,000"}],"note":"示範金額：購買與查餘額出貨前接真實金流與卡片系統，不接真金流。餘額可分次使用，不找零。","title":"禮物卡・送人先看面額"},
    render: (s, x) => `<section class="sec gift-sec" id="${s.id}" data-wfs-gift data-endpoint="${esc(x.endpoint || '')}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="gift-grid" role="group" aria-label="選擇禮物卡面額">`
      + list(x.items, it => `<button type="button" class="gift-card" data-name="${esc(it.name)}" data-amount="${Number(it.amount)}" data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + it.detail + ' ' + it.category)}" aria-pressed="false">`
          + `<span class="filter-meta">${esc(it.category)}</span><b>NT$ ${Number(it.amount).toLocaleString('zh-TW')}</b>`
          + `<span>${esc(it.name)}</span><span class="gift-detail">${esc(it.detail)}</span></button>`)
      + `</div><form class="gift-form" naminglidate>`
      + `<label class="bcal-label"><span>收禮人信箱</span><input class="gift-email" type="email" autocomplete="email" placeholder="friend@example.com"></label>`
      + `<label class="bcal-label"><span>祝福訊息</span><input class="gift-msg" type="text" placeholder="生日快樂！"></label>`
      + `<button type="submit" class="cta cta-inline">購買禮物卡</button></form>`
      + `<p class="gift-status note" role="status" aria-live="polite">${x.endpoint ? '請先選面額，再填收禮人信箱。' : '示範模式：不會真的購買或扣款。'}</p></section>`
  }/*ENTRY-END*/;
