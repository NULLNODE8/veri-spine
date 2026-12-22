// VERI render item web:site-search（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'site-search';
export const entry =
/*ENTRY-BEGIN*/{
    label: '全站搜尋', slots: ['title', 'placeholder', 'note'],
    defaults: { title: '搜尋全站', placeholder: '輸入關鍵字…', note: '搜尋範圍：所有頁面區塊、文章與案例，純前端不送出資料。' },
    render: (s, x) => `<section class="sec site-search" id="${s.id}" data-wfs-site-search><h2>${esc(x.title)}</h2>`
      + `<form class="search-bar" data-wfs-site-form role="search">`
      + `<input type="search" data-wfs-site-input placeholder="${esc(x.placeholder || '輸入關鍵字…')}" aria-label="${esc(x.title)}">`
      + `<button class="cta cta-inline" type="submit">搜尋</button></form>`
      + `<p class="search-status" data-wfs-site-status role="status">輸入關鍵字開始搜尋。</p>`
      + `<div class="site-results" data-wfs-site-results></div>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<script type="application/json" class="wfs-site-index">[]<\/script></section>`
  }/*ENTRY-END*/;
