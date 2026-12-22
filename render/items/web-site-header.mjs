// VERI render item web:site-header（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'site-header';
export const entry =
/*ENTRY-BEGIN*/{
    label: '全站導覽列', slots: ['brand', 'links', 'ctaLabel', 'ctaHref'],
    defaults: { brand: '山霧選物', ctaLabel: '開始選購', ctaHref: '#shop',
      links: [{ label: '商品', href: '#shop' }, { label: '故事', href: '#story' },
        { label: '門市', href: '#stores' }, { label: '聯絡', href: '#contact' }] },
    render: (s, x) => `<section class="sec cb-root cb-header" id="${s.id}"><div class="cb-bar">`
      + `<b class="cb-brand">${escC(x.brand)}</b>`
      + `<button type="button" class="cb-btn cb-menu-btn" data-cb="menu" aria-expanded="false">選單</button>`
      + `<nav class="cb-nav" data-cb-nav>${listC(x.links, l => `<a href="${escC(l.href)}">${escC(l.label)}</a>`)}</nav>`
      + `<a class="cb-cta" href="${escC(x.ctaHref)}">${escC(x.ctaLabel)}</a></div></section>`
  }/*ENTRY-END*/;
