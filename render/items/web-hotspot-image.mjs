// VERI render item web:hotspot-image（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'hotspot-image';
export const entry =
/*ENTRY-BEGIN*/{
    label: '熱點圖', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'image', 'imageAlt', 'items'],
    defaults: {"image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><path d='M300 210 h200 l28 300 h-256 z' fill='%233E7C86'/><path d='M345 210 v-45 a55 55 0 0 1 110 0 v45' fill='none' stroke='%23435060' stroke-width='18'/><rect x='400' y='300' width='95' height='80' fill='%232F5D50'/><rect x='285' y='478' width='230' height='32' fill='%23435060'/></svg>","imageAlt":"湖青帆布袋部位示意圖：肩背帶、拉鍊口袋與底部補強位置","items":[{"detail":"垂長 28 公分，穿厚外套也背得上肩；接縫交叉車縫，拉力測試 15 公斤不斷。","label":"肩背帶","linkPage":"","x":50,"y":22},{"detail":"內裡防潑水，護照與錢包剛好放得下；拉鍊頭加長，戴手套也拉得開。","label":"拉鍊口袋","linkPage":"","x":62,"y":57},{"detail":"雙層車縫加底板，放地上不塌；底寬 12 公分，水壺站得穩不倒。","label":"底部補強","linkPage":"","x":50,"y":82}],"note":"點圖上的熱點看每個部位為什麼這樣做；圖片為示範圖案，出貨前換真實商品照。","title":"湖青帆布袋 NT$680・部位細節"},
    render: (s, x) => `<section class="sec hotspot-sec" id="${s.id}" data-wfs-hotspot><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="hotspot-stage">`
      + (x.image ? `<img class="hotspot-img" src="${esc(x.image)}" alt="${esc(x.imageAlt)}">`
                 : `<div class="hotspot-placeholder" role="img" aria-label="產品圖佔位，尚未提供圖片"><span>尚未提供圖片</span><small>熱點位置先排好，換真圖即生效</small></div>`)
      + list(x.items, (it, i) => `<button type="button" class="hotspot-dot" style="left:${Number(it.x)}%;top:${Number(it.y)}%" data-index="${i}" aria-pressed="false" aria-label="熱點：${esc(it.label)}">${i + 1}</button>`)
      + `</div>`
      + list(x.items, (it, i) => `<div class="hotspot-panel" data-index="${i}" hidden><h3>${i + 1}. ${esc(it.label)}</h3><p>${esc(it.detail)}</p>`
          + (it.linkPage ? `<p><a href="${esc(it.linkPage)}.html">看更多</a></p>` : '') + `</div>`)
      + `<p class="hotspot-hint note">點任一熱點顯示說明。</p></section>`
  }/*ENTRY-END*/;
