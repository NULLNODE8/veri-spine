// VERI render item web:receipt-checkout（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'receipt-checkout';
export const entry =
/*ENTRY-BEGIN*/{
    label: '收據式結帳', slots: ['title', 'cta', 'note'],
    defaults: { title: '結帳收據', cta: '送出訂單', note: '送單後待核銷，核銷完成才成立' },
    render: (s, x) => `<section class="sec checkout" id="${s.id}"><div class="receipt" id="receipt">
      <h2>${esc(x.title)}</h2>
      <div class="receipt-lines" id="receiptLines"><p class="empty">尚未選商品</p></div>
      <div class="receipt-total"><span>合計</span><b id="total">NT$0</b></div>
      <div class="progress" aria-hidden="true"><i id="progressBar"></i></div>
      <label class="last5">匯款帳號末五碼<input id="last5" inputmode="numeric" maxlength="5" placeholder="12345" autocomplete="off"></label>
      <button class="cta" id="submitBtn" type="button">${esc(x.cta)}</button>
      <p class="note">${esc(x.note)}</p>
      <p class="done" id="doneMsg" hidden>已送單，待organizer核銷末五碼。<span class="stamp" id="stamp">已收</span></p>
      <div class="toast" id="toast" hidden>訂單已送出</div>
    </div></section>`
  }/*ENTRY-END*/;
