// VERI render item web:quick-view（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'quick-view';
export const entry =
/*ENTRY-BEGIN*/{
    label: '商品快速檢視', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"category":"包袋","detail":"18 安士厚帆布、內裡拉鍊袋、分隔三格，肩背手提兩用；寬 38 × 高 40 公分。","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><path d='M300 210 h200 l28 300 h-256 z' fill='%233E7C86'/><path d='M345 210 v-45 a55 55 0 0 1 110 0 v45' fill='none' stroke='%23435060' stroke-width='18'/><rect x='345' y='330' width='110' height='90' fill='%23EFE7D8'/><circle cx='640' cy='120' r='42' fill='%23FFB511'/></svg>","imageAlt":"湖青帆布袋示意圖","linkPage":"","name":"湖青帆布袋","price":680,"summary":"日常通勤，內袋可放 13 吋筆電。"},{"category":"文具","detail":"192 頁、攤平裝訂、附書籤帶；紙面不透墨，鋼筆也寫得住。","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><rect x='270' y='110' width='260' height='400' rx='14' fill='%23B5502F'/><rect x='270' y='110' width='34' height='400' fill='%23435060'/><path d='M340 200 h150 M340 260 h150 M340 320 h105' stroke='%23EFE7D8' stroke-width='12'/></svg>","imageAlt":"磚紅筆記本示意圖","linkPage":"","name":"磚紅筆記本","price":320,"summary":"方格內頁，適合草稿與清單。"},{"category":"服飾","detail":"帽子可拆、雙向拉鍊、三個口袋；M 號衣長 68 公分，174 公分穿剛好。","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><path d='M330 120 h140 l90 90 55 200 -85 25 -25 -120 v195 h-210 v-195 l-25 120 -85 -25 55 -200 z' fill='%232F5D50'/><path d='M400 120 v490' stroke='%23EFE7D8' stroke-width='10'/><circle cx='400' cy='250' r='10' fill='%23FFB511'/></svg>","imageAlt":"森林綠外套示意圖","linkPage":"","name":"森林綠外套","price":2480,"summary":"防潑水，春秋通勤。"},{"category":"生活","detail":"高溫陶、釉面逐個檢查；可進洗碗機與微波爐，把手接縫一年保固。","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><path d='M270 190 h260 l-28 300 h-204 z' fill='%239AA3A8'/><path d='M530 250 h55 a70 70 0 0 1 0 140 h-62' fill='none' stroke='%23435060' stroke-width='22'/><path d='M330 130 q25 -35 0 -70 M420 130 q25 -35 0 -70' fill='none' stroke='%23435060' stroke-width='12'/></svg>","imageAlt":"石灰馬克杯示意圖","linkPage":"","name":"石灰馬克杯","price":450,"summary":"350ml，把手好握。"}],"note":"不用離開列表就能看規格與價格；圖片為示範圖案，示範商品出貨前換真實資料與連結。","title":"精選商品，點開先看細節"},
    render: (s, x) => `<section class="sec quickview-sec" id="${s.id}" data-wfs-quickview><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<ul class="quickview-list">${list(x.items, (it, i) => `<li class="quickview-card">`
          + (it.image ? `<figure class="quickview-fig"><img src="${esc(it.image)}" alt="${esc(it.imageAlt)}"></figure>`
                      : `<div class="quickview-initial" aria-hidden="true">${esc(String(it.name ?? '?').trim().charAt(0) || '?')}</div>`)
          + `<b>${esc(it.name)}</b><span class="filter-meta">${esc(it.category)}・${esc(it.summary)}</span>`
          + `<span class="filter-price">${money(it.price)}</span>`
          + `<button type="button" class="quickview-open" data-index="${i}">快速檢視</button></li>`)}</ul>`
      + list(x.items, (it, i) => `<dialog class="wfs-dialog quickview-dialog" data-index="${i}" aria-label="${esc(it.name)} 快速檢視">`
          + (it.image ? `<figure class="quickview-fig"><img src="${esc(it.image)}" alt="${esc(it.imageAlt)}"></figure>` : '')
          + `<p class="author-role">${esc(it.category)}</p><h3>${esc(it.name)}</h3>`
          + `<p class="filter-price">${money(it.price)}</p><p>${esc(it.detail || it.summary)}</p>`
          + (it.linkPage ? `<p><a class="cta cta-inline" href="${esc(it.linkPage)}.html">看完整頁面</a></p>`
                         : `<p class="note">尚未連商品頁，示範狀態。</p>`)
          + `<form method="dialog"><button class="quickview-close">關閉</button></form></dialog>`)
      + `</section>`
  }/*ENTRY-END*/;
