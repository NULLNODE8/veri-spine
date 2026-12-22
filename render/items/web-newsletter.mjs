// VERI render item web:newsletter（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'newsletter';
export const entry =
/*ENTRY-BEGIN*/{
    label: '訂閱電子報', variants: ['standard', 'dark', 'compact'], slots: ['title', 'body', 'placeholder', 'cta', 'endpoint', 'successMsg', 'errorMsg', 'privacyNote'],
    defaults: { title: '訂閱電子報', body: '每月一封，只寫值得你打開的東西，不寄廣告。',
      placeholder: 'you@example.com', cta: '訂閱', endpoint: '',
      successMsg: '訂閱成功，請到信箱點確認連結（雙重確認）。',
      errorMsg: '訂閱失敗，請檢查信箱或網路後再試一次。',
      privacyNote: '只用來寄電子報，隨時可退訂，不會把信箱給第三方。' },
    render: (s, x) => `<section class="sec newsletter" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + `<p class="nl-body">${esc(x.body)}</p>`
      + `<form class="nl-form" data-wfs-newsletter data-endpoint="${esc(x.endpoint || '')}" data-success="${esc(x.successMsg || '')}" data-error="${esc(x.errorMsg || '')}" naminglidate>`
      + `<label class="field"><span>電子信箱 *</span><input name="email" type="email" required autocomplete="email" placeholder="${esc(x.placeholder || 'you@example.com')}"></label>`
      + `<label class="nl-consent"><input type="checkbox" name="consent" required> 我同意收到電子報</label>`
      + `<label class="wfs-hp" aria-hidden="true">請勿填寫<input name="_hp" tabindex="-1" autocomplete="off"></label>`
      + `<button class="cta cta-inline" type="submit">${esc(x.cta)}</button>`
      + `<p class="form-status" role="status" aria-live="polite" hidden></p></form>`
      + (x.privacyNote ? `<p class="note">${esc(x.privacyNote)}</p>` : '')
      + `</section>`
  }/*ENTRY-END*/;
