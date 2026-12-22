// VERI render item web:product-detail（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'product-detail';
export const entry =
/*ENTRY-BEGIN*/{
    label: '單品詳情', slots: ['product', 'variants', 'stock'],
    defaults: { stock: 12, variants: { axes: AXES }, product: {
      id: 'p1', title: '湖青厚磅帆布袋', subtitle: '16 盎司帆布・示範虛構商品',
      price: 680, origPrice: 850, unit: '約 NT$680 / 件', images: [
        { label: '正面色塊佔位圖', color: '#31584c', alt: '正面色塊佔位圖' },
        { label: '側面色塊佔位圖', color: '#476e61', alt: '側面色塊佔位圖' },
        { label: '內袋色塊佔位圖', color: '#6b7d63', alt: '內袋色塊佔位圖' },
        { label: '背帶色塊佔位圖', color: '#8f6b4e', alt: '背帶色塊佔位圖' }] } },
    render: (s, x) => {
      const p = x.product || {}, imgs = Array.isArray(p.images) ? p.images : [];
      const first = imgs[0] || { label: '商品色塊佔位圖', color: '#31584c', alt: '色塊佔位圖' };
      const info = stockInfoM(x.stock), state = info.state === '充足' ? '正常' : info.state;
      const disc = p.origPrice > p.price ? `-${Math.round((1 - p.price / p.origPrice) * 100)}%` : '';
      return `<section class="sec cm-root" id="${s.id}"><article class="cm-comp cm-product-detail" data-component="product-detail" data-state="${state}" data-product-id="${escM(p.id)}" data-price="${Number(p.price || 0)}" data-title="${escM(p.title)}">`
        + `<div class="cm-pd-media"><div class="cm-pd-stage" data-pd-stage style="background:${escM(first.color)}" role="img" aria-label="${escM(first.alt || first.label)}">`
        + `<span class="cm-placeholder-cap" data-pd-stage-label>${escM(first.label)}・無實拍</span></div>`
        + `<div class="cm-pd-thumbs" role="group" aria-label="商品圖縮圖切換">`
        + listM(imgs, (im, i) => `<button type="button" class="cm-thumb${i === 0 ? ' is-active' : ''}" data-pd-thumb="${i}" data-color="${escM(im.color)}" data-label="${escM(im.label)}" aria-pressed="${i === 0}"><span class="cm-thumb-swatch" style="background:${escM(im.color)}" aria-hidden="true"></span><span>圖 ${i + 1}</span></button>`)
        + `</div></div><div class="cm-pd-body"><div class="cm-pd-head"><h3>${escM(p.title)}</h3>${badgeM(x.stock)}</div>`
        + `<p class="cm-pd-sub">${escM(p.subtitle)}</p><div class="cm-price-row">`
        + `<span class="cm-price-main cm-price-accent cm-num">${moneyM(p.price)}</span>`
        + (p.origPrice ? `<span class="cm-price-orig cm-num">${moneyM(p.origPrice)}</span>` : '')
        + (disc ? `<span class="cm-price-disc cm-num">${disc}</span>` : '') + '</div>'
        + `<p class="cm-price-unit">${escM(p.unit || '')}</p>`
        + `<div class="cm-comp cm-variant-picker" data-component="variant-picker">${pickerM(x.variants?.axes || [])}</div>`
        + `<div class="cm-pd-state-demo" role="group" aria-label="快速切換庫存情境示範"><span class="cm-meta-label">庫存狀態實測：</span>`
        + `<button type="button" class="cm-btn cm-btn-ghost" data-pd-stock-sim="12">正常（12）</button>`
        + `<button type="button" class="cm-btn cm-btn-ghost" data-pd-stock-sim="3">低庫存（3）</button>`
        + `<button type="button" class="cm-btn cm-btn-ghost" data-pd-stock-sim="0">售完（0）</button></div>`
        + `<div class="cm-pd-actions"><button type="button" class="cm-btn cm-btn-outline" data-pd-add ${info.code === 'sold-out' ? 'disabled' : ''}>${info.code === 'sold-out' ? '已售完（暫停訂購）' : '加入購物車'}</button>`
        + `<span class="cm-live-msg" data-pd-live aria-live="polite"></span></div></div></article></section>`;
    }
  }/*ENTRY-END*/;
