// VERI render item web:booking（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'booking';
export const entry =
/*ENTRY-BEGIN*/{
    label: '預約時段', slots: ['title', 'note', 'cta', 'endpoint', 'successMsg', 'errorMsg', 'sessions'],
    defaults: {"cta":"送出預約","endpoint":"","errorMsg":"送出失敗，請檢查網路後再試一次，或直接打電話到迪化店。","note":"每場約 90 分鐘，含材料與燒窯，成品兩週後寄出或到店領取。未設 endpoint 時送出只會顯示未設定提示。","sessions":[{"booked":5,"capacity":8,"date":"2026-12-26","time":"10:00"},{"booked":8,"capacity":8,"date":"2026-12-26","time":"14:00"},{"booked":3,"capacity":8,"date":"2026-12-27","time":"10:00"},{"booked":2,"capacity":10,"date":"2027-01-02","time":"10:00"},{"booked":0,"capacity":10,"date":"2027-01-02","time":"14:00"}],"successMsg":"預約已送出，我們會在一個工作天內打電話確認。","title":"手作陶杯體驗預約"},
    render: (s, x) => `<section class="sec booking" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + `<form class="booking-form" data-wfs-booking data-endpoint="${esc(x.endpoint || '')}" data-success="${esc(x.successMsg || '')}" data-error="${esc(x.errorMsg || '')}" naminglidate>`
      + `<fieldset class="booking-sessions"><legend>選時段</legend>${list(x.sessions, (se, i) => {
          const left = Math.max(0, (Number(se.capacity) || 0) - (Number(se.booked) || 0));
          const full = left <= 0;
          return `<label class="session${full ? ' is-full' : ''}"><input type="radio" name="session" value="${esc(se.date)} ${esc(se.time)}" ${full ? 'disabled' : ''}>`
            + `<span class="session-when"><b>${esc(se.date)}</b> ${esc(se.time)}</span>`
            + `<span class="session-left">${full ? '額滿' : '剩 ' + left + ' 位'}</span></label>`;
        })}</fieldset>`
      + `<label class="field"><span>姓名 *</span><input name="name" required autocomplete="name"></label>`
      + `<label class="field"><span>電話 *</span><input name="phone" type="tel" required autocomplete="tel"></label>`
      + `<label class="wfs-hp" aria-hidden="true">請勿填寫<input name="_hp" tabindex="-1" autocomplete="off"></label>`
      + `<button class="cta cta-inline" type="submit">${esc(x.cta)}</button>`
      + `<p class="form-status" role="status" aria-live="polite" hidden></p></form>`
      + `<p class="note">${esc(x.note)}</p>${s.variant === 'split' ? '</div></div>' : ''}</section>`
  }/*ENTRY-END*/;
