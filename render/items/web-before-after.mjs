// VERI render item web:before-after（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'before-after';
export const entry =
/*ENTRY-BEGIN*/{
    label: '前後對比滑桿', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'beforeLabel', 'afterLabel', 'beforeImage', 'beforeAlt', 'afterImage', 'afterAlt', 'start'],
    defaults: {"afterAlt":"改版後示意圖：白底湖青帆布袋，內袋位置清楚","afterImage":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><rect x='90' y='90' width='620' height='420' fill='%23FFFFFF'/><path d='M300 210 h200 l28 300 h-256 z' fill='%233E7C86'/><path d='M345 210 v-45 a55 55 0 0 1 110 0 v45' fill='none' stroke='%23435060' stroke-width='18'/><circle cx='640' cy='120' r='42' fill='%23FFB511'/></svg>","afterLabel":"改版後・白底加內袋示意","beforeAlt":"改版前示意圖：灰底、無比例參照","beforeImage":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><rect x='90' y='90' width='620' height='420' fill='%23C9C2B4'/><path d='M90 300 h620 M400 90 v420' stroke='%238A8378' stroke-width='8'/><circle cx='400' cy='300' r='70' fill='%238A8378'/></svg>","beforeLabel":"改版前・灰底隨手拍","note":"拖動滑桿比較。左邊是舊版灰底隨手拍，右邊是新版白底加比例尺；兩張都是示範圖案，出貨前換真實照片。","start":50,"title":"商品圖改版：先看差在哪"},
    render: (s, x) => {
      const pane = (img, alt, label, cls) => img
        ? `<figure class="ba-pane ${cls}"><img src="${esc(img)}" alt="${esc(alt)}"><figcaption>${esc(label)}</figcaption></figure>`
        : `<div class="ba-pane ba-placeholder ${cls}" role="img" aria-label="${esc(label)}佔位，尚未提供圖片"><span>${esc(label)}</span><small>尚未提供圖片</small></div>`;
      return `<section class="sec beforeafter-sec" id="${s.id}" data-wfs-beforeafter style="--ba:${Number(x.start ?? 50)}%">`
        + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<div class="ba-stage">${pane(x.afterImage, x.afterAlt, x.afterLabel || '之後', 'ba-after')}${pane(x.beforeImage, x.beforeAlt, x.beforeLabel || '之前', 'ba-before')}`
        + `<span class="ba-divider" aria-hidden="true"></span></div>`
        + `<label class="ba-control"><span>${esc(x.beforeLabel || '之前')}</span>`
        + `<input type="range" class="ba-range" min="0" max="100" step="1" value="${Number(x.start ?? 50)}" aria-label="前後對比位置">`
        + `<span>${esc(x.afterLabel || '之後')}</span></label></section>`;
    }
  }/*ENTRY-END*/;
