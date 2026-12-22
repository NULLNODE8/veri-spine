// VERI render item web:ledger-list（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'ledger-list';
export const entry =
/*ENTRY-BEGIN*/{
    label: '帳本式清單', variants: ['standard', 'compact'], slots: ['title', 'items'],
    defaults: {"items":[{"id":"canvas-bag","limit":20,"name":"湖青帆布袋","note":"厚磅帆布，內袋可放 13 吋筆電","price":680},{"id":"notebook","limit":30,"name":"磚紅方格筆記本","note":"A5 方格內頁，可攤平書寫","price":320},{"id":"jacket","limit":12,"name":"森林綠輕量外套","note":"防潑水表布，附收納袋","price":1880},{"id":"ceramic-cup","limit":24,"name":"手工陶杯","note":"霧面釉，容量約 320ml","price":480},{"id":"linen-apron","limit":15,"name":"亞麻圍裙","note":"交叉背帶，兩側大口袋","price":980}],"title":"本週group-buy清單"},
    render: (s, x) => `<section class="sec ledger" id="${s.id}"><h2>${esc(x.title)}</h2><div class="rows">${list(x.items, it => `
      <div class="row" data-item="${esc(it.id)}" data-price="${it.price}" data-limit="${Math.max(0, Math.floor(Number(it.limit) || 0))}">
        <div class="row-main"><b>${esc(it.name)}</b><small>${esc(it.note)}・限量 ${it.limit}</small></div>
        <div class="row-price">${money(it.price)}</div>
        ${stepperHtml({ name: it.name, minusAttrs: 'data-step="-1"', plusAttrs: 'data-step="1"' })}
      </div>`)}</div></section>`
  }/*ENTRY-END*/;
