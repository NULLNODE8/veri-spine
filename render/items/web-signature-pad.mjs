// VERI render item web:signature-pad（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'signature-pad';
export const entry =
/*ENTRY-BEGIN*/{
    label: '簽名板', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'disclaimer', 'penWidth', 'endpoint'],
    defaults: {"disclaimer":"示範簽名：未設 endpoint 時簽名只在本機，不會傳送，也不是具法律效力的電子簽章。","endpoint":"","note":"在框內用手指或滑鼠簽名；也可以改填姓名作為替代。簽完按確認，退貨單號會寄到信箱。","penWidth":3,"title":"退換貨同意簽名"},
    render: (s, x) => `<section class="sec signature-sec" id="${s.id}" data-wfs-signature data-endpoint="${esc(x.endpoint || '')}" data-pen="${Number(x.penWidth ?? 3)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<canvas class="signature-canvas" width="720" height="240" role="img" aria-label="簽名畫布，在框內簽名"></canvas>`
      + `<p class="signature-bar"><button type="button" class="signature-clear">清除重簽</button>`
      + `<button type="button" class="signature-download">下載簽名圖</button>`
      + `<button type="button" class="cta cta-inline signature-submit">確認簽名</button></p>`
      + `<label class="signature-name"><span>或填寫姓名（替代簽名）</span>`
      + `<input class="signature-name-input" type="text" autocomplete="name" placeholder="王小明"></label>`
      + `<p class="signature-status note" role="status" aria-live="polite">${esc(x.disclaimer)}</p></section>`
  }/*ENTRY-END*/;
