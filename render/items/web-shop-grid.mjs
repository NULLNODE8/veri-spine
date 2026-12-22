// VERI render item web:shop-grid（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'shop-grid';
export const entry =
/*ENTRY-BEGIN*/{
    label: '商品卡片＋購物車', variants: ['card', 'compact', 'wide', 'horizontal'],
    slots: ['title', 'items', 'endpoint', 'note', 'columns', 'ratio'],
    defaults: {"columns":3,"endpoint":"","items":[{"category":"熱門","compareAt":0,"id":"canvas-bag","image":"","imageAlt":"","limit":0,"name":"湖青帆布袋","note":"厚磅帆布，內袋可放 13 吋筆電","price":680,"status":"available","stock":-1},{"category":"文具","compareAt":420,"id":"notebook","image":"","imageAlt":"","limit":0,"name":"磚紅方格筆記本","note":"A5 方格內頁，可攤平書寫","price":320,"status":"available","stock":-1},{"category":"服飾","compareAt":0,"id":"jacket","image":"","imageAlt":"","limit":0,"name":"森林綠輕量外套","note":"防潑水表布，附收納袋","price":1880,"status":"available","stock":-1},{"category":"器皿","compareAt":0,"id":"ceramic-cup","image":"","imageAlt":"","limit":2,"name":"手工陶杯","note":"霧面釉，容量約 320ml","price":480,"status":"available","stock":3},{"category":"廚房","compareAt":0,"id":"linen-apron","image":"","imageAlt":"","limit":0,"name":"亞麻圍裙","note":"交叉背帶，兩側大口袋","price":980,"status":"available","stock":-1},{"category":"食品","compareAt":0,"id":"tea-box","image":"","imageAlt":"","limit":0,"name":"冷泡茶禮盒","note":"四款茶包，冷泡 6 小時","price":560,"status":"available","stock":-1}],"note":"數量用 + − 調整，數字即訂購件數；無圖顯示誠實佔位，不假裝照片。示範結帳不接真金流，送出後由店家聯絡確認。","ratio":"4/5","title":"本週選物"},
    // 卡片化（2026-12-22 使用者定：每個商品是一個卡片）：圖上文下、圖比
    // 預設 4/5（RESEARCH V9-A 推薦節奏，未定案）、品名+價格併一行、狀態徽章
    // 一卡一枚（售完>低庫存剩≤5>折扣）、共用 stepper 常駐保留數量即購物車
    // 與抽屜同步/限量到頂停/售完收 stepper。欄數 variant card=3/compact=4/
    // wide=2，columns 插槽可覆寫 2–4；手機一律 2 欄（3 欄卡太窄品名截斷）。
    render: (s, x) => {
      const items = x.items ?? [];
      const variant = ['card', 'compact', 'wide', 'horizontal'].includes(s.variant) ? s.variant : 'card';
      const cols = variant === 'horizontal' ? 2
        : [2, 3, 4].includes(Number(x.columns)) ? Number(x.columns)
        : variant === 'compact' ? 4 : variant === 'wide' ? 2 : 3;
      const ratio = ['4/5', '1/1', '3/4'].includes(x.ratio) ? x.ratio : '4/5';
      const card = (it, i) => {
        const stock = it.stock == null || it.stock === '' ? -1 : Math.floor(Number(it.stock));
        const soldout = it.status === 'soldout' || stock === 0;
        const limit = Math.max(0, Math.floor(Number(it.limit) || 0));
        const compareAt = Math.max(0, Number(it.compareAt) || 0);
        const badge = soldout ? '<span class="shop-badge is-soldout">已售完</span>'
          : stock > 0 && stock <= 5 ? `<span class="shop-badge is-low">剩 ${stock} 件</span>`
          : compareAt > Number(it.price) ? `<span class="shop-badge is-sale">省 ${Math.round((1 - Number(it.price) / compareAt) * 100)}%</span>` : '';
        return `<article class="shop-card${soldout ? ' is-soldout' : ''}" data-shop-item="${esc(it.id)}" data-price="${Number(it.price)}" data-limit="${limit}" data-category="${esc(it.category ?? '')}" data-search="${esc((it.name ?? '') + ' ' + (it.note ?? '') + ' ' + (it.category ?? ''))}">`
          + `<div class="shop-media">`
          + (it.image
            ? `<img class="shop-thumb" src="${esc(it.image)}" alt="${esc(it.imageAlt)}" loading="lazy" decoding="async">`
            : `<span class="shop-thumb shop-thumb-empty" aria-hidden="true"><i>${esc(String(it.name ?? '').slice(0, 1))}</i></span>`)
          + badge + `</div>`
          + `<div class="shop-body">`
          + (it.category ? `<span class="shop-cat">${esc(it.category)}</span>` : '')
          + `<div class="shop-head"><b>${esc(it.name)}</b><span class="shop-price">${money(it.price)}</span></div>`
          + `<p>${esc(it.note)}</p>`
          + `<div class="shop-row">`
          + (compareAt > Number(it.price) ? `<span class="shop-compare">${money(compareAt)}</span>` : '')
          + (limit ? `<span class="shop-limit">限量 ${limit}</span>` : '')
          + (soldout
            ? `<span class="shop-state">已售完</span>`
            : stepperHtml({ name: it.name, minusAttrs: `data-shop-step="${esc(it.id)}:-1"`, plusAttrs: `data-shop-step="${esc(it.id)}:1"`, countAttrs: `data-shop-count="${esc(it.id)}"` }))
          + `</div></div></article>`;
      };
      return `<section class="sec shop shop-v-${variant}" id="${s.id}" data-wfs-shop data-endpoint="${esc(x.endpoint || '')}" style="--shop-ratio:${ratio}"><h2>${esc(x.title)}</h2><div class="shop-grid" data-cols="${cols}">${items.map(card).join('')}</div><p class="note">${esc(x.note)}</p></section>`;
    }
  }/*ENTRY-END*/;
