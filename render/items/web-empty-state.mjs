// VERI render item web:empty-state（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'empty-state';
export const entry =
/*ENTRY-BEGIN*/{
    label: '空狀態', slots: ['title', 'body', 'cta', 'linkPage'],
    defaults: {"body":"本週group-buy到 12/28 23:59 截止，湖青帆布袋與手工陶杯都還在，先去逛逛再決定。","cta":"看本週選物","linkPage":"","title":"購物車還是空的"},
    render: (s, x) => `<section class="sec empty-state" id="${s.id}"><div class="empty-box"><h2>${esc(x.title)}</h2><p>${esc(x.body)}</p>${x.linkPage ? `<a class="cta cta-inline" href="${esc(x.linkPage)}.html">${esc(x.cta)}</a>` : `<button class="cta cta-inline" type="button">${esc(x.cta)}</button>`}</div></section>`
  }/*ENTRY-END*/;
