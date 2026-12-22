// VERI render item web:type-specimen（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'type-specimen';
export const entry =
/*ENTRY-BEGIN*/{
    label: '語言字體展示', variants: ['standard', 'compact'], slots: ['title', 'note', 'fontName', 'samples'],
    defaults: { title: '字體展示', note: '使用系統字體展示，不載入外部字體；實際字形依裝置而異。', fontName: '系統黑體', samples: [
      { label: '繁體中文標題', lang: 'zh-TW', text: '骨架先行，品味後判', size: 40, weight: 800, note: '標題字重' },
      { label: '繁體中文內文', lang: 'zh-TW', text: '先定版面與插槽，再填真實內容，檢查全綠之後才判品味。', size: 16, weight: 400, note: '內文行高' },
      { label: 'English', lang: 'en', text: 'Structure first, taste last.', size: 28, weight: 700, note: 'Latin' },
      { label: '日本語', lang: 'ja', text: '骨組みを先に決める', size: 24, weight: 700, note: '日本語' },
      { label: '數字', lang: 'numbers', text: '0123456789 NT$1,280', size: 24, weight: 700, note: 'tabular' }] },
    render: (s, x) => `<section class="sec specimen" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + (x.fontName ? `<p class="specimen-font">${esc(x.fontName)}</p>` : '')
      + `<div class="specimen-list">${list(x.samples, sm => `<div class="specimen-item">`
          + `<p class="specimen-meta">${[sm.label, sm.lang, (Number(sm.size) || 16) + 'px', '字重 ' + (Number(sm.weight) || 400), sm.note].filter(Boolean).map(esc).join('・')}</p>`
          + `<p class="specimen-text" lang="${esc(sm.lang === 'numbers' ? 'en' : sm.lang)}" style="font-size:${Number(sm.size) || 16}px;font-weight:${Number(sm.weight) || 400}">${esc(sm.text)}</p></div>`)}</div></section>`
  }/*ENTRY-END*/;
