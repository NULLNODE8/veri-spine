// VERI render item web:login-demo（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'login-demo';
export const entry =
/*ENTRY-BEGIN*/{
    label: '會員登入（示範）', variants: ['standard', 'split'], slots: ['title', 'note', 'cta', 'endpoint', 'protectedTitle', 'protectedBody', 'sideTitle', 'sideBody'],
    defaults: {"cta":"登入","endpoint":"","note":"前端示範：未設 endpoint 時任意信箱＋8 碼以上密碼即可解鎖，不儲存密碼、不是真驗證。","protectedBody":"1 月會員日 1/9–1/11：全館 9 折、進階會員免運券加倍送，點數餘額與訂單進度登入後查看。（示範：前端隱藏不是真的保護，敏感資料不要放。）","protectedTitle":"會員專區","title":"會員登入","sideTitle":"山霧選物會員","sideBody":"登入查看點數、訂單進度與會員日優惠；示範分屏 45:55，1020px 以下收單欄。"},
    render: (s, x) => `<section class="sec login-demo" id="${s.id}">${s.variant === 'split' ? `<div class="auth-split"><div class="auth-side"><h2>${esc(x.sideTitle)}</h2><p>${esc(x.sideBody)}</p></div><div class="auth-form">` : ''}<h2>${esc(x.title)}</h2>`
      + `<form class="steps" data-wfs-login data-endpoint="${esc(x.endpoint || '')}" naminglidate>`
      + `<label class="field"><span>信箱 *</span><input name="email" type="email" required autocomplete="email" placeholder="you@example.com"></label>`
      + `<label class="field"><span>密碼 *</span><input name="password" type="password" required autocomplete="current-password" placeholder="至少 8 碼"></label>`
      + `<label class="wfs-hp" aria-hidden="true">請勿填寫<input name="_hp" tabindex="-1" autocomplete="off"></label>`
      + `<button class="cta cta-inline" type="submit">${esc(x.cta)}</button>`
      + `<p class="form-status" role="status" aria-live="polite" hidden></p></form>`
      + `<div class="protected-box" data-wfs-protected hidden><h3>${esc(x.protectedTitle)}</h3><p>${esc(x.protectedBody)}</p>`
      + `<p><button type="button" class="cta cta-inline" data-wfs-logout>登出</button></p></div>`
      + `<p class="note">${esc(x.note)}</p></section>`
  }/*ENTRY-END*/;
