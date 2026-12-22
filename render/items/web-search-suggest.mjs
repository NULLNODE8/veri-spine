// VERI render item web:search-suggest（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'search-suggest';
export const entry =
/*ENTRY-BEGIN*/{
    label: '搜尋建議下拉', variants: ['standard', 'compact'], slots: ['title', 'note', 'placeholder', 'items'],
    defaults: { title: '找商品', note: '輸入關鍵字即時出現建議，方向鍵選取、Enter 前往；熱門關鍵字可直接點。', placeholder: '搜尋商品、分類…', items: [
      { term: '帆布袋', category: '包袋', linkPage: '', popular: 'yes' },
      { term: '筆記本', category: '文具', linkPage: '', popular: 'yes' },
      { term: '防潑水外套', category: '服飾', linkPage: '', popular: 'yes' },
      { term: '馬克杯', category: '生活', linkPage: '', popular: 'no' },
      { term: '後背包', category: '包袋', linkPage: '', popular: 'no' }] },
    render: (s, x) => `<section class="sec suggest-sec" id="${s.id}" data-wfs-suggest><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<form class="suggest-form" role="search"><label class="suggest-label">搜尋`
      + `<input type="search" class="suggest-input" placeholder="${esc(x.placeholder)}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="${s.id}-list" aria-autocomplete="list"></label>`
      + `<ul class="suggest-list" id="${s.id}-list" role="listbox" hidden>${list(x.items, (it, i) =>
          `<li class="suggest-item" role="option" id="${s.id}-opt-${i}" aria-selected="false" data-term="${esc(it.term)}" data-category="${esc(it.category)}" data-link="${esc(it.linkPage || '')}"><b>${esc(it.term)}</b><span>${esc(it.category)}</span></li>`)}</ul>`
      + `<p class="suggest-empty note" hidden>沒有符合的建議，換個關鍵字試試。</p></form>`
      + `<p class="suggest-popular"><span>熱門：</span>${list((x.items ?? []).filter(i => i.popular === 'yes'),
          it => `<button type="button" class="suggest-chip" data-term="${esc(it.term)}">${esc(it.term)}</button>`)}</p>`
      + `<p class="suggest-status note" role="status" aria-live="polite"></p></section>`
  }/*ENTRY-END*/;
