// VERI render item web:address-book（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'address-book';
export const entry =
/*ENTRY-BEGIN*/{
    label: '地址簿', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"address":"信義區松仁路 100 號 5 樓","category":"住家","city":"台北市","isDefault":"yes","name":"林小安","phone":"0912-345-678"},{"address":"大同區迪化街一段 200 號（迪化店）","category":"公司","city":"台北市","isDefault":"no","name":"林小安","phone":"0912-345-678"},{"address":"西區公益路 50 號","category":"家人","city":"台中市","isDefault":"no","name":"陳大同","phone":"0987-654-321"}],"note":"示範地址：出貨前接真實會員地址資料，勿公開他人個資。結帳時可改選其他地址。","title":"收件地址簿・預設寄住家"},
    render: (s, x) => `<section class="sec addr-sec" id="${s.id}" data-wfs-addr>`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<ul class="addr-list">${list(x.items, it =>
          `<li class="addr-item${it.isDefault === 'yes' ? ' is-default' : ''}" data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + it.city + ' ' + it.address + ' ' + it.category)}">`
          + `<div class="addr-body"><b>${esc(it.name)}</b><span class="filter-meta">${esc(it.category)}・${esc(it.phone)}</span>`
          + `<p>${esc(it.city)}${esc(it.address)}</p></div>`
          + `<span class="addr-state">${it.isDefault === 'yes' ? '預設地址' : ''}</span>`
          + `<span class="addr-actions"><button type="button" class="addr-default" ${it.isDefault === 'yes' ? 'disabled' : ''}>設為預設</button>`
          + `<button type="button" class="addr-copy" data-text="${esc(it.city + it.address)}">複製地址</button></span></li>`)}</ul>`
      + `<p class="addr-status note" role="status" aria-live="polite">設為預設只影響本機顯示，出貨前接真實會員資料。</p></section>`
  }/*ENTRY-END*/;
