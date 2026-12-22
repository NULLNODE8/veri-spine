// VERI render item web:wishlist-grid（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'wishlist-grid';
export const entry =
/*ENTRY-BEGIN*/{
    label: '願望清單', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: { title: '先收藏，之後再決定', note: '收藏只存在本機瀏覽器，不送出資料；可只看已收藏。', items: [
      { name: '湖青帆布袋', category: '包袋', price: 680, note: '日常通勤' },
      { name: '磚紅筆記本', category: '文具', price: 320, note: '方格內頁' },
      { name: '森林綠外套', category: '服飾', price: 2480, note: '防潑水' },
      { name: '石灰馬克杯', category: '生活', price: 450, note: '350ml' }] },
    render: (s, x) => `<section class="sec wishlist-sec" id="${s.id}" data-wfs-wishlist><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="wishlist-bar"><button type="button" class="wishlist-only" aria-pressed="false">只看已收藏</button>`
      + `<span class="wishlist-count" role="status" aria-live="polite"></span></p>`
      + `<ul class="wishlist-list">${list(x.items, it => `<li class="wishlist-card" data-name="${esc(it.name)}"><b>${esc(it.name)}</b>`
          + `<span class="filter-meta">${esc(it.category)}・${esc(it.note)}</span><span class="filter-price">${money(it.price)}</span>`
          + `<button type="button" class="wishlist-toggle" aria-pressed="false" aria-label="收藏 ${esc(it.name)}">♡ 收藏</button></li>`)}</ul>`
      + `<p class="empty wishlist-empty" hidden>還沒有收藏，點商品上的收藏先留下來。</p></section>`
  }/*ENTRY-END*/;
