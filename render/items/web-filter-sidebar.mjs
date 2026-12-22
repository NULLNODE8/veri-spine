// VERI render item web:filter-sidebar（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'filter-sidebar';
export const entry =
/*ENTRY-BEGIN*/{
    label: '篩選側欄', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: { title: '商品篩選', note: '分類、價格區間與排序都在本機即時篩選；示範商品出貨前換真實資料。', items: [
      { name: '湖青帆布袋', category: '包袋', price: 680, note: '日常通勤' },
      { name: '磚紅筆記本', category: '文具', price: 320, note: '方格內頁' },
      { name: '森林綠外套', category: '服飾', price: 2480, note: '防潑水' },
      { name: '石灰馬克杯', category: '生活', price: 450, note: '350ml' },
      { name: '墨黑後背包', category: '包袋', price: 1980, note: '筆電隔層' },
      { name: '赭黃圍巾', category: '服飾', price: 880, note: '羊毛混紡' }] },
    render: (s, x) => {
      const cats = [...new Set((x.items ?? []).map(i => i.category).filter(Boolean))];
      const prices = (x.items ?? []).map(i => Number(i.price) || 0);
      const max = prices.length ? Math.max(...prices) : 0;
      return `<section class="sec filter-sec" id="${s.id}" data-wfs-filter><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<div class="filter-layout"><form class="filter-panel" aria-label="篩選條件">`
        + `<fieldset><legend>分類</legend>`
        + list(cats, c => `<label class="filter-check"><input type="checkbox" value="${esc(c)}"> ${esc(c)}</label>`)
        + `</fieldset><label class="filter-field">最高價格（NT$）<input type="number" class="filter-max" min="0" step="10" value="${max}" inputmode="numeric"></label>`
        + `<label class="filter-field">排序<select class="filter-sort"><option value="default">預設</option><option value="price-asc">價格低到高</option><option value="price-desc">價格高到低</option><option value="name">名稱</option></select></label>`
        + `<button type="button" class="filter-clear">清除篩選</button></form>`
        + `<div class="filter-results"><p class="filter-count" role="status" aria-live="polite"></p>`
        + `<ul class="filter-list">${list(x.items, it => `<li class="filter-card" data-category="${esc(it.category)}" data-price="${Number(it.price) || 0}" data-name="${esc(it.name)}"><b>${esc(it.name)}</b><span class="filter-meta">${esc(it.category)}・${esc(it.note)}</span><span class="filter-price">${money(it.price)}</span></li>`)}</ul>`
        + `<p class="empty filter-empty" hidden>沒有符合條件的商品，請放寬價格或清除分類。</p></div></div></section>`;
    }
  }/*ENTRY-END*/;
