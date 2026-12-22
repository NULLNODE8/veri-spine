// VERI render item web:wabisabi-blank（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'wabisabi-blank';
export const entry =
/*ENTRY-BEGIN*/{
    label: '侘寂留白段', slots: ['line'],
    defaults: { line: '一句話，留白就是內容。' },
    render: (s, x) => `<section class="sec blank" id="${s.id}"><p>${esc(x.line)}</p></section>`
  }/*ENTRY-END*/;
