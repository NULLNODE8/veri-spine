// VERI render item web:footer-cta（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'footer-cta';
export const entry =
/*ENTRY-BEGIN*/{
    label: '頁尾行動', variants: ['standard', 'center', 'dark'], slots: ['title', 'cta', 'note', 'linkPage'],
    defaults: {"cta":"看本週選物","linkPage":"","note":"單筆滿 NT$1,500 免運，7 天內瑕疵免費換新","title":"把喜歡的日常帶回家"},
    render: (s, x) => `<section class="sec footer-cta" id="${s.id}"><h2>${esc(x.title)}</h2>${x.linkPage ? `<a class="cta cta-inline" href="${esc(x.linkPage)}.html">${esc(x.cta)}</a>` : `<button class="cta cta-inline" type="button">${esc(x.cta)}</button>`}<p class="note">${esc(x.note)}</p></section>`
  }/*ENTRY-END*/;
