// VERI render item web:icon-row（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'icon-row';
export const entry =
/*ENTRY-BEGIN*/{
    label: 'icon 列', variants: ['standard', 'signage', 'sticker'], slots: ['title', 'items'],
    defaults: {"items":[{"label":"搜尋商品","glyph":"circle"},{"label":"購物車","glyph":"cart"},{"label":"通知中心","glyph":"bell"},{"label":"我的帳號","glyph":"person"},{"label":"訂單進度查詢","glyph":"box"},{"label":"會員點數兌換","glyph":"star"}],"title":"功能入口（示範 icon：二十四網格、描邊一點九、重點只點一處）"},
    render: (s, x) => `<section class="sec icon-sec" id="${s.id}"><h2>${esc(x.title)}</h2><div class="icon-row">${list(x.items, it =>
      `<span class="icon-item"><svg class="wfs-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none"/><path d="M7 12h10M12 7v10" fill="none"/></svg><span>${esc(it.label)}</span></span>`)}</div></section>`
  }/*ENTRY-END*/;
