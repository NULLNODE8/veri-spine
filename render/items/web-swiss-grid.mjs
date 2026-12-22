// VERI render item web:swiss-grid（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'swiss-grid';
export const entry =
/*ENTRY-BEGIN*/{
    label: '瑞士網格', slots: ['title', 'cells'],
    defaults: {"cells":[{"body":"先問能不能用三年。帆布袋看車縫，陶杯看釉面，過不了就不上架。","heading":"耐用"},{"body":"拉鍊、背帶、釦子壞了要找得到零件，修得好才算真的環保。","heading":"好修"},{"body":"材料、工錢、運費各占多少寫在商品頁，不用「限時特價」逼人下單。","heading":"價格說得清楚"}],"title":"我們挑東西的三個原則"},
    render: (s, x) => `<section class="sec swiss" id="${s.id}"><h2>${esc(x.title)}</h2><div class="cells">${list(x.cells, c => `<article class="cell"><b>${esc(c.heading)}</b><p>${esc(c.body)}</p></article>`)}</div></section>`
  }/*ENTRY-END*/;
