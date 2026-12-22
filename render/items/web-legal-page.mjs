// VERI render item web:legal-page（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'legal-page';
export const entry =
/*ENTRY-BEGIN*/{
    label: '條款隱私頁', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'updatedAt', 'items'],
    defaults: {"items":[{"body":"訂單成立以確認信為準；價格含稅，運費滿 NT$1,000 免運、未滿 NT$60，結帳頁先顯示總價才付款。","heading":"訂購與付款"},{"body":"收到商品 7 天內保持完整可退換，來回運費由我們負擔；退款退回原付款方式，約 3–5 個工作天入帳。","heading":"退換貨"},{"body":"僅蒐集完成訂單與客服聯繫所需的姓名、電話與地址，不出售給第三方，物流商只取得配送所需資料。","heading":"個人資料蒐集"},{"body":"訂單資料保存 5 年供保固查詢；使用者可隨時要求查詢、更正或刪除個人資料，我們於 14 天內處理完畢。","heading":"資料保存與刪除"},{"body":"條款修訂時公告於本頁並標示日期，重大變更另寄信通知；繼續使用即視為同意修訂內容。","heading":"條款修訂"}],"note":"示範條文：出貨前換成經法務確認的正式條款。重點先講：7 天退換、個資不外售、可要求刪除。","title":"服務條款與隱私權","updatedAt":"2026-12-21"},
    render: (s, x) => `<section class="sec legal-sec" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="legal-updated">最後更新：<time datetime="${esc(x.updatedAt)}">${esc(x.updatedAt)}</time></p>`
      + `<nav class="legal-toc" aria-label="條款目錄"><ol>${list(x.items, (it, i) =>
          `<li><a href="#${s.id}-c${i + 1}">${esc(it.heading)}</a></li>`)}</ol></nav>`
      + list(x.items, (it, i) => `<article class="legal-clause" id="${s.id}-c${i + 1}"><h3>${i + 1}. ${esc(it.heading)}</h3><p>${esc(it.body)}</p></article>`)
      + `</section>`
  }/*ENTRY-END*/;
