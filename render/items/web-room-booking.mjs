// VERI render item web:room-booking（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'room-booking';
export const entry =
/*ENTRY-BEGIN*/{
    label: '房型預訂', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'checkIn', 'checkOut', 'endpoint', 'items'],
    defaults: {"checkIn":"2027-01-03","checkOut":"2027-01-05","endpoint":"","items":[{"area":24,"beds":"一大床","capacity":2,"category":"雙人房","name":"標準雙人房","pricePerNight":3200,"roomsLeft":3,"status":"available"},{"area":36,"beds":"兩大床","capacity":4,"category":"家庭房","name":"家庭四人房","pricePerNight":5200,"roomsLeft":1,"status":"available"},{"area":30,"beds":"三張單人床墊","capacity":3,"category":"家庭房","name":"和式三人房","pricePerNight":4500,"roomsLeft":2,"status":"available"},{"area":48,"beds":"一大床＋沙發床","capacity":3,"category":"套房","name":"海景套房","pricePerNight":8800,"roomsLeft":0,"status":"full"}],"note":"示範房型與價格：出貨前接真實房況、取消政策與訂房系統。總價先算給你看：家庭四人房 2 晚 NT$10,400，含早餐與停車。","title":"選擇房型・1/3–1/5 共 2 晚"},
    render: (s, x) => `<section class="sec room-sec" id="${s.id}" data-wfs-room data-endpoint="${esc(x.endpoint || '')}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="room-dates"><label class="bcal-label"><span>入住日期</span><input class="room-checkin" type="date" value="${esc(x.checkIn)}"></label>`
      + `<label class="bcal-label"><span>退房日期</span><input class="room-checkout" type="date" value="${esc(x.checkOut)}"></label>`
      + `<p class="room-nights" aria-live="polite"></p></div>`
      + `<ul class="room-list">${list(x.items, it =>
          `<li class="room-item is-${esc(it.status)}" data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + it.beds + ' ' + it.category)}">`
          + `<div class="room-body"><span class="filter-meta">${esc(it.category)}・可住 ${Number(it.capacity)} 人・${Number(it.area)}㎡</span><b>${esc(it.name)}</b>`
          + `<span class="room-beds">${esc(it.beds)}</span>`
          + `<span class="room-left">${it.status === 'full' || Number(it.roomsLeft) <= 0 ? '已滿房' : '剩 ' + Number(it.roomsLeft) + ' 間'}</span></div>`
          + `<div class="room-price-box"><span class="room-price">NT$ ${Number(it.pricePerNight).toLocaleString('zh-TW')}</span><span class="filter-meta">每晚</span>`
          + `<span class="room-total" data-price="${Number(it.pricePerNight)}"></span>`
          + `<button type="button" class="room-select" data-name="${esc(it.name)}" data-price="${Number(it.pricePerNight)}" aria-pressed="false"${it.status === 'full' || Number(it.roomsLeft) <= 0 ? ' disabled' : ''}>選此房型</button></div></li>`)}</ul>`
      + `<button type="button" class="cta cta-inline room-confirm" disabled>確認預訂</button>`
      + `<p class="room-status note" role="status" aria-live="polite">${x.endpoint ? '選日期與房型後確認送出。' : '示範模式：預訂不會真的成立或扣款。'}</p></section>`
  }/*ENTRY-END*/;
