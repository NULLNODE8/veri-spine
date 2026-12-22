// VERI render item web:author-card（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'author-card';
export const entry =
/*ENTRY-BEGIN*/{
    label: '作者卡', variants: ['standard', 'compact'],
    slots: ['name', 'role', 'bio', 'image', 'imageAlt', 'website', 'email', 'articlesLabel', 'articlesLinkPage'],
    defaults: {"articlesLabel":"看林小安的 24 篇文章","articlesLinkPage":"","bio":"賣了八年日用品，寫文章只講一件事：這東西為什麼耐用。帆布袋、陶杯與價格拆解系列都出自她手。示範資料，出貨前換真實作者。","email":"hello@example.com","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23EFE7D8'/><circle cx='400' cy='235' r='105' fill='%233E7C86'/><path d='M215 600 a185 150 0 0 1 370 0 z' fill='%23435060'/><circle cx='640' cy='120' r='42' fill='%23FFB511'/></svg>","imageAlt":"林小安頭像示意圖","name":"林小安","role":"選物主編・迪化店店長","website":"https://example.com"},
    render: (s, x) => `<section class="sec author" id="${s.id}"><div class="author-card">`
      + (x.image
        ? `<figure class="author-fig"><img src="${esc(x.image)}" alt="${esc(x.imageAlt)}"></figure>`
        : `<div class="author-initial" aria-hidden="true">${esc(String(x.name ?? '?').trim().charAt(0) || '?')}</div>`)
      + `<div class="author-body"><p class="author-role">${esc(x.role)}</p><h2>${esc(x.name)}</h2>`
      + `<p class="author-bio">${esc(x.bio)}</p>`
      + `<p class="author-links">`
      + (x.website ? `<a href="${esc(x.website)}" target="_blank" rel="noopener noreferrer">網站</a>` : '')
      + (x.email ? `<a href="mailto:${esc(x.email)}">${esc(x.email)}</a>` : '')
      + (x.articlesLinkPage ? `<a href="${esc(x.articlesLinkPage)}.html">${esc(x.articlesLabel || '看作者文章')}</a>` : '')
      + `</p></div></div></section>`
  }/*ENTRY-END*/;
