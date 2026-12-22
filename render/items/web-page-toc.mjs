// VERI render item web:page-toc（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'page-toc';
export const entry =
/*ENTRY-BEGIN*/{
    label: '頁面目錄', variants: ['standard', 'numbered', 'scrollspy'], slots: ['title', 'note'],
    defaults: {"note":"目錄依本頁區塊自動產生，點標題跳到該段；新增區塊後不用手動維護。","title":"本頁目錄"},
    render: (s, x) => `<section class="sec page-toc" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<nav class="toc" aria-label="${esc(x.title)}" data-wfs-toc></nav></section>`
  }/*ENTRY-END*/;
