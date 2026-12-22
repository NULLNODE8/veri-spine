// VERI render item web:store-inventory（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'store-inventory';
export const entry =
/*ENTRY-BEGIN*/{
    label: '門市庫存', variants: ['standard', 'compact'], slots: ['title', 'note', 'lowAt', 'items'],
    defaults: {"items":[{"category":"書籍","name":"骨架庫使用手冊","note":"展示架 A","sku":"BOOK-001","stock":12,"store":"台北門市","updated":"2026-12-21"},{"category":"套組","name":"範本專案包","note":"低於門檻，補貨中","sku":"KIT-002","stock":2,"store":"台北門市","updated":"2026-12-21"},{"category":"周邊","name":"品牌貼紙","note":"售完，預計 12/27 補貨","sku":"STK-003","stock":0,"store":"台中門市","updated":"2026-12-20"},{"category":"書籍","name":"骨架庫使用手冊","note":"櫃檯旁書架","sku":"BOOK-001","stock":6,"store":"台中門市","updated":"2026-12-21"},{"category":"書籍","name":"工作坊講義","note":"活動限定","sku":"BOOK-004","stock":9,"store":"高雄門市","updated":"2026-12-21"},{"category":"套組","name":"範本專案包","note":"展示品一件","sku":"KIT-002","stock":4,"store":"高雄門市","updated":"2026-12-21"}],"lowAt":3,"note":"庫存為示範值，出貨前接真實庫存來源並標更新時間。","title":"門市庫存"},
    render: (s, x) => {
      const lowAt = Number(x.lowAt ?? 3);
      const state = n => n <= 0 ? ['out', '缺貨'] : n <= lowAt ? ['low', '低庫存'] : ['in', '有貨'];
      return `<section class="sec inventory" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + ((x.items ?? []).length
          ? `<ul class="inventory-list">${list(x.items, it => { const [cls, label] = state(Number(it.stock) || 0);
              return `<li class="inventory-item is-${cls}"><div class="inventory-body"><h3>${esc(it.name)}</h3>`
                + `<p class="inventory-meta">${[it.store, it.category, it.sku, it.updated ? '更新 ' + it.updated : '', it.note].filter(Boolean).map(esc).join('・')}</p></div>`
                + `<p class="inventory-stock"><b>${Number(it.stock) || 0}</b><span>${label}</span></p></li>`; })}</ul>`
          : `<p class="empty">目前沒有庫存資料。</p>`)
        + `</section>`;
    }
  }/*ENTRY-END*/;
