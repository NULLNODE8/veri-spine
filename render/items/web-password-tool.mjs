// VERI render item web:password-tool（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'password-tool';
export const entry =
/*ENTRY-BEGIN*/{
    label: '密碼強度與產生器', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'length', 'includeUpper', 'includeLower', 'includeDigits', 'includeSymbols'],
    defaults: { title: '密碼工具', note: '產生與檢查都在本機瀏覽器完成，不傳送、不儲存你輸入或產生的密碼。',
      length: 16, includeUpper: 'yes', includeLower: 'yes', includeDigits: 'yes', includeSymbols: 'yes' },
    render: (s, x) => `<section class="sec password" id="${s.id}" data-wfs-password data-length="${Number(x.length)}"`
      + ` data-upper="${esc(x.includeUpper)}" data-lower="${esc(x.includeLower)}" data-digits="${esc(x.includeDigits)}" data-symbols="${esc(x.includeSymbols)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<label class="password-field">檢查密碼強度（本機檢查）`
      + `<input class="password-check" type="password" autocomplete="off" placeholder="輸入要檢查的密碼"></label>`
      + `<p class="password-meter" aria-hidden="true"><i></i></p>`
      + `<p class="password-strength" role="status" aria-live="polite">尚未輸入</p>`
      + `<p class="password-actions"><button type="button" class="cta cta-inline password-generate">產生 ${Number(x.length)} 碼密碼</button>`
      + `<button type="button" class="password-toggle" disabled>顯示</button>`
      + `<button type="button" class="password-copy" disabled>複製</button></p>`
      + `<p class="password-output-wrap"><output class="password-output" aria-label="產生的密碼">尚未產生</output></p>`
      + `<p class="password-status note" role="status" aria-live="polite"></p></section>`
  }/*ENTRY-END*/;
