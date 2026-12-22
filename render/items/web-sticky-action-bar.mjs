// VERI render item web:sticky-action-bar（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'sticky-action-bar';
export const entry =
/*ENTRY-BEGIN*/{
    label: '手機行動列', slots: ['price', 'note', 'ctaLabel', 'secondaryLabel', 'disabled'],
    defaults: { price: 'NT$680', note: '含稅，運費 NT$80，滿 NT$1,200 免運，維修保固 2 年', ctaLabel: '加入購物車', secondaryLabel: '收藏', disabled: 'no' },
    render: (s, x) => `<section class="sec cb-root cb-action-sec" id="${s.id}"><div class="cb-action-bar">`
      + `<div class="cb-action-price"><b>${escC(x.price)}</b><small class="cb-small">${escC(x.note)}</small></div>`
      + (x.secondaryLabel ? `<button type="button" class="cb-btn" data-cb="action-secondary">${escC(x.secondaryLabel)}</button>` : '')
      + `<button type="button" class="cb-cta" data-cb="action-cta" ${x.disabled === 'yes' ? 'disabled' : ''}>${x.disabled === 'yes' ? '已售完' : escC(x.ctaLabel)}</button>`
      + `</div><p class="cb-small" data-cb-action-status></p></section>`
  }/*ENTRY-END*/;
