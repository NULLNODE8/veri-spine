// VERI render item web:editorial-split（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'editorial-split';
export const entry =
/*ENTRY-BEGIN*/{
    label: '圖文編輯', slots: ['title', 'body', 'pullquote', 'image', 'imageAlt', 'imageCaption', 'focalX', 'focalY', 'ratio'], variants: ['standard', 'image-left', 'image-top', 'text'],
    defaults: {"body":"工坊每週三開窯。陶杯出窯後先靜置一天，讓釉面穩定，再逐個檢查：杯口有沒有缺角、把手接縫牢不牢、裝熱水會不會燙手。過關的才貼上山霧的標籤，沒過的回到工坊當練習品，不打折混賣。價格 NT$480 裡，材料與窯費約占四成，師傅工錢三成，剩下是包裝、運費與店面成本——這些都寫在商品頁上。","focalX":50,"focalY":50,"image":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 800 600%27><rect width=%27800%27 height=%27600%27 fill=%27%23EFE7D8%27/><path d=%27M0 150 H800 M0 300 H800 M0 450 H800 M200 0 V600 M400 0 V600 M600 0 V600%27 stroke=%27%23C9BBA3%27 stroke-width=%274%27/><circle cx=%27400%27 cy=%27300%27 r=%27130%27 fill=%27%23C65D3B%27/><circle cx=%27400%27 cy=%27300%27 r=%2786%27 fill=%27%23EFE7D8%27/></svg>","imageAlt":"陶杯俯視示意插圖，置於方格背景中央","imageCaption":"手工陶杯，霧面釉，NT$480","pullquote":"賣不掉的瑕疵品，不該用折扣推給客人。","ratio":"4/3","title":"一隻陶杯，從拉坯到上架要過幾關"},
    render: (s, x) => `<section class="sec editorial" id="${s.id}"><h2>${esc(x.title)}</h2>${x.image && s.variant !== 'text' ? `<figure class="img-fig ed-fig"><img class="ed-img" src="${esc(x.image)}" alt="${esc(x.imageAlt)}" style="aspect-ratio:${esc(x.ratio || '4/3')};object-position:${Number(x.focalX ?? 50)}% ${Number(x.focalY ?? 50)}%">${x.imageCaption ? `<figcaption class="img-caption">${esc(x.imageCaption)}</figcaption>` : ''}</figure>` : ''}<div class="ed-cols"><p>${esc(x.body)}</p><blockquote>${esc(x.pullquote)}</blockquote></div></section>`
  }/*ENTRY-END*/;
