// VERI render item web:breadcrumb-nav（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'breadcrumb-nav';
export const entry =
/*ENTRY-BEGIN*/{
    label: '麵包屑導覽', variants: ['standard', 'compact'], slots: ['label', 'items'],
    defaults: {"items":[{"label":"首頁","linkPage":"index","note":"回到網站首頁"},{"label":"文章","linkPage":"","note":"文章列表"},{"label":"骨架先行，品味後判","linkPage":"","note":"目前頁面"}],"label":"麵包屑"},
    render: (s, x) => `<section class="sec breadcrumb" id="${s.id}"><nav aria-label="${esc(x.label || '麵包屑')}">`
      + `<ol class="crumb-list">${list(x.items, (it, i, arr) => {
          const last = i === (x.items?.length ?? 0) - 1;
          return `<li class="crumb-item">${it.linkPage && !last
            ? `<a href="${esc(it.linkPage)}.html">${esc(it.label)}</a>`
            : `<span${last ? ' aria-current="page"' : ''}>${esc(it.label)}</span>`}`
            + (last ? '' : '<span class="crumb-sep" aria-hidden="true">/</span>') + `</li>`;
        })}</ol></nav></section>`
  }/*ENTRY-END*/;
