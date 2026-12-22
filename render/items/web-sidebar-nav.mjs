// VERI render item web:sidebar-nav（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'sidebar-nav';
export const entry =
/*ENTRY-BEGIN*/{
    label: '側欄導覽', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"current":"no","group":"下單前","label":"配送與運費","linkPage":"index"},{"current":"yes","group":"下單前","label":"退換貨辦法","linkPage":""},{"current":"no","group":"下單前","label":"尺寸怎麼量","linkPage":""},{"current":"no","group":"下單後","label":"訂單查詢","linkPage":""},{"current":"no","group":"下單後","label":"維修與保固","linkPage":""},{"current":"no","group":"下單後","label":"會員點數","linkPage":""}],"note":"分組導覽，手機可收合；目前頁面會標示出來，不用猜自己在哪。","title":"購物指南"},
    render: (s, x) => {
      const groups = [];
      for (const it of x.items ?? []) {
        const g = it.group || '導覽';
        let bucket = groups.find(b => b.name === g);
        if (!bucket) { bucket = { name: g, items: [] }; groups.push(bucket); }
        bucket.items.push(it);
      }
      return `<section class="sec sidebar-sec" id="${s.id}" data-wfs-sidebar><div class="sidebar-layout">`
        + `<div class="sidebar-main"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<button type="button" class="sidebar-toggle" aria-expanded="true" aria-controls="${s.id}-nav">收合導覽</button></div>`
        + `<nav class="sidebar-nav" id="${s.id}-nav" aria-label="${esc(x.title)}">`
        + list(groups, g => `<p class="sidebar-group">${esc(g.name)}</p><ul class="sidebar-list">`
            + list(g.items, it => `<li>${it.linkPage && it.current !== 'yes'
                ? `<a href="${esc(it.linkPage)}.html">${esc(it.label)}</a>`
                : `<span${it.current === 'yes' ? ' aria-current="page" class="is-current"' : ''}>${esc(it.label)}</span>`}</li>`)
            + `</ul>`)
        + `</nav></div></section>`;
    }
  }/*ENTRY-END*/;
