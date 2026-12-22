// VERI render item web:booking-calendar（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'booking-calendar';
export const entry =
/*ENTRY-BEGIN*/{
    label: '預約日曆', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'service', 'endpoint', 'items'],
    defaults: {"endpoint":"","items":[{"booked":1,"capacity":4,"date":"2027-01-05","time":"10:00"},{"booked":4,"capacity":4,"date":"2027-01-05","time":"14:00"},{"booked":2,"capacity":4,"date":"2027-01-06","time":"10:00"},{"booked":0,"capacity":2,"date":"2027-01-06","time":"16:00"},{"booked":3,"capacity":4,"date":"2027-01-07","time":"11:00"},{"booked":0,"capacity":4,"date":"2027-01-07","time":"15:00"}],"note":"示範時段：出貨前接真實預約系統與名額來源。已滿的時段保留可見，方便改選前後場次；每場 60 分鐘、最多 4 人。","service":"一對一選物諮詢（60 分鐘，迪化店）","title":"預約門市選物諮詢"},
    render: (s, x) => {
      const dates = [...new Set((x.items ?? []).map(i => i.date))];
      return `<section class="sec bcal-sec" id="${s.id}" data-wfs-bcal data-endpoint="${esc(x.endpoint || '')}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="bcal-service">${esc(x.service)}</p>`
      + `<div class="bcal-grid" role="group" aria-label="選擇預約日期與時段">`
      + list(dates, d => `<div class="bcal-day"><h3>${esc(d)}</h3><div class="bcal-slots">`
        + list((x.items ?? []).filter(i => i.date === d), it => {
            const left = Number(it.capacity) - Number(it.booked);
            return `<button type="button" class="bcal-slot" data-date="${esc(it.date)}" data-time="${esc(it.time)}" aria-pressed="false"${left <= 0 ? ' disabled' : ''}>`
              + `<b>${esc(it.time)}</b><span>${left <= 0 ? '已額滿' : '剩 ' + left + ' 位'}</span></button>`; })
        + `</div></div>`)
      + `</div><form class="bcal-form" naminglidate>`
      + `<label class="bcal-label"><span>姓名</span><input class="bcal-name" type="text" autocomplete="name" placeholder="王小明"></label>`
      + `<label class="bcal-label"><span>電話</span><input class="bcal-phone" type="tel" autocomplete="tel" placeholder="0912-345-678"></label>`
      + `<label class="wfs-hp" aria-hidden="true">請勿填寫<input class="bcal-honeypot" name="_hp" tabindex="-1" autocomplete="off"></label>`
      + `<button type="submit" class="cta cta-inline">確認預約</button></form>`
      + `<p class="bcal-status note" role="status" aria-live="polite">${x.endpoint ? '請先選日期時段，再填姓名電話。' : '示範模式：預約不會真的送出。'}</p></section>`;
    }
  }/*ENTRY-END*/;
