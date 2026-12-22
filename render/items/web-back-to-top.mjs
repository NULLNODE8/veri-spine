// VERI render item web:back-to-top（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'back-to-top';
export const entry =
/*ENTRY-BEGIN*/{
    label: '回到頂部＋閱讀進度', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'label', 'showAfter', 'progress'],
    defaults: {"label":"回到頂部","note":"這篇約 6 分鐘。捲動超過門檻才出現回到頂部，頂部細線顯示讀到哪；減少動態偏好時直接跳回，不播動畫。","progress":"yes","showAfter":600,"title":"帆布袋怎麼挑（閱讀中）"},
    render: (s, x) => `<section class="sec backtop-sec" id="${s.id}" data-wfs-backtop data-show-after="${Number(x.showAfter ?? 600)}" data-progress="${esc(x.progress || 'yes')}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + (x.progress === 'yes' ? `<div class="reading-progress" aria-hidden="true"><i></i></div>` : '')
      + `<button type="button" class="backtop-btn" hidden aria-label="${esc(x.label || '回到頂部')}">↑ ${esc(x.label || '回到頂部')}</button></section>`
  }/*ENTRY-END*/;
