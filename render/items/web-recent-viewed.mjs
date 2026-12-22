// VERI render item web:recent-viewed（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'recent-viewed';
export const entry =
/*ENTRY-BEGIN*/{
    label: '最近瀏覽', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: { title: '最近瀏覽', note: '看過的商品會留在這裡，清除只影響本機紀錄；示範資料出貨前換真實瀏覽紀錄。', items: [
      { name: '湖青帆布袋', category: '包袋', price: 680, viewedAt: '2026-12-21', linkPage: '' },
      { name: '磚紅筆記本', category: '文具', price: 320, viewedAt: '2026-12-20', linkPage: '' },
      { name: '森林綠外套', category: '服飾', price: 2480, viewedAt: '2026-12-19', linkPage: '' }] },
    render: (s, x) => `<section class="sec recent-sec" id="${s.id}" data-wfs-recent><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="recent-bar"><span class="recent-count" role="status" aria-live="polite"></span>`
      + `<button type="button" class="recent-clear">清除紀錄</button></p>`
      + `<ul class="recent-list">${list(x.items, it => `<li class="recent-card"><b>${esc(it.name)}</b>`
          + `<span class="filter-meta">${esc(it.category)}・${esc(it.viewedAt)} 瀏覽</span>`
          + `<span class="filter-price">${money(it.price)}</span>`
          + (it.linkPage ? `<a class="recent-link" href="${esc(it.linkPage)}.html">再看一次</a>`
                         : `<span class="note">尚未連商品頁，示範狀態。</span>`) + `</li>`)}</ul>`
      + `<p class="empty recent-empty" hidden>最近瀏覽已清除，逛逛其他商品吧。</p></section>`
  }/*ENTRY-END*/;
