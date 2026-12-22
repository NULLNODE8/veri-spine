// VERI render item web:site-footer（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'site-footer';
export const entry =
/*ENTRY-BEGIN*/{
    label: '頁尾地圖', slots: ['brand', 'columns', 'contact', 'legal'],
    defaults: { brand: '山霧選物', contact: 'hello@example.com', legal: '© 2026 山霧選物（示範）',
      columns: [{ title: '逛逛', links: '全部商品|本週新品|禮物專區' },
        { title: '幫忙', links: '運送說明|退換貨|常見問題' },
        { title: '關於', links: '品牌故事|門市資訊|聯絡我們' }] },
    render: (s, x) => `<section class="sec cb-root cb-footer" id="${s.id}"><b class="cb-brand">${escC(x.brand)}</b>`
      + `<div class="cb-cols">${listC(x.columns, c => `<div class="cb-col"><b>${escC(c.title)}</b>`
        + listC(cellsC(c.links), l => `<a href="#">${escC(l)}</a>`) + '</div>')}</div>`
      + `<p class="cb-small">${escC(x.contact)}<br>${escC(x.legal)}</p></section>`
  }/*ENTRY-END*/;
