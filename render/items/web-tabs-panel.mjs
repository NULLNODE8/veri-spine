// VERI render item web:tabs-panel（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'tabs-panel';
export const entry =
/*ENTRY-BEGIN*/{
    label: '標籤頁', variants: ['standard', 'compact'], slots: ['title', 'note', 'tabs'],
    defaults: {"note":"先看結論：18 安士厚帆布、內袋分三格，裝得下 13 吋筆電與水壺。價格與規格為示範資料，出貨前換真實商品。","tabs":[{"body":"提把垂長 28 公分，穿厚外套也背得上肩；袋身落在腰側，走路不撞大腿。2026 年售出 1,240 顆，退貨率 1.8%，多半是買錯尺寸。","category":"商品","heading":"為什麼這顆袋子賣了三年","label":"總覽"},{"body":"寬 38 × 高 40 × 底寬 12 公分，重 420 克。18 安士棉帆布，內裡拉鍊袋一只、分隔袋兩格，提把接縫交叉車縫補強。","category":"規格","heading":"尺寸與材質，一次看清","label":"規格"},{"body":"平日 15:00 前下單當日出貨，宅配 1–2 天送達；滿 NT$1,000 免運，未滿運費 NT$60。超商取貨 2–3 天，貨到簡訊通知。","category":"配送","heading":"下單後什麼時候到","label":"配送"},{"body":"收到後 7 天內保持完整可退換，來回運費我們出。車縫脫線一年內免費維修，寄回門市或宅配到府收件都可以。","category":"售後","heading":"不合用，7 天內退","label":"退換貨"}],"title":"湖青帆布袋 NT$680"},
    render: (s, x) => `<section class="sec tabs" id="${s.id}" data-wfs-tabs><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="tab-list" role="tablist" aria-label="${esc(x.title)}">`
      + list(x.tabs, (t, i) => `<button type="button" role="tab" id="${s.id}-tab-${i}" aria-controls="${s.id}-panel-${i}" aria-selected="${i === 0 ? 'true' : 'false'}" tabindex="${i === 0 ? '0' : '-1'}" class="tab-btn${i === 0 ? ' is-active' : ''}">${esc(t.label)}</button>`)
      + `</div>`
      + list(x.tabs, (t, i) => `<div role="tabpanel" id="${s.id}-panel-${i}" aria-labelledby="${s.id}-tab-${i}" class="tab-panel" ${i === 0 ? '' : 'hidden'}>`
          + `<h3>${esc(t.heading || t.label)}</h3><p>${esc(t.body)}</p></div>`)
      + `</section>`
  }/*ENTRY-END*/;
