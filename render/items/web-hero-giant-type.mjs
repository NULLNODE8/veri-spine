// VERI render item web:hero-giant-type（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'hero-giant-type';
export const entry =
/*ENTRY-BEGIN*/{
    label: '巨字壓圖首屏', slots: ['brand', 'title', 'sub', 'meta', 'linkPage', 'linkText', 'image', 'imageAlt', 'imageCaption', 'focalX', 'focalY'], variants: ['standard', 'center', 'dark'],
    defaults: {"brand":"山霧選物","focalX":50,"focalY":45,"image":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 1200 800%27><rect width=%271200%27 height=%27800%27 fill=%27%23E8E0D0%27/><circle cx=%27900%27 cy=%27190%27 r=%27110%27 fill=%27%23C65D3B%27/><path d=%27M0 620 L320 300 L560 520 L800 260 L1200 620 L1200 800 L0 800 Z%27 fill=%27%232F4F3E%27/><path d=%27M0 700 L260 480 L520 660 L820 430 L1200 700 L1200 800 L0 800 Z%27 fill=%27%231E3329%27/></svg>","imageAlt":"夕陽下的層疊山巒插圖","imageCaption":"山霧選物 2026 冬季主視覺","linkPage":"","linkText":"看本週選物","meta":"台北迪化・台中審計・高雄駁二｜週二至週日營業","sub":"從台灣工坊與小農手裡，挑耐用、好看、價格說得清楚的日常用品。","title":"把日常，過成喜歡的樣子"},
    render: (s, x) => `<section class="sec hero" id="${s.id}"><div class="brand">${esc(x.brand)}</div><h1>${esc(x.title)}</h1><p class="hero-sub">${esc(x.sub)}</p><p class="hero-meta">${esc(x.meta)}</p>${x.image ? `<figure class="img-fig"><img class="hero-img" src="${esc(x.image)}" alt="${esc(x.imageAlt)}" style="object-position:${Number(x.focalX ?? 50)}% ${Number(x.focalY ?? 50)}%">${x.imageCaption ? `<figcaption class="img-caption">${esc(x.imageCaption)}</figcaption>` : ''}</figure>` : ''}${x.linkPage ? `<p style="margin-top:22px"><a class="cta cta-inline" href="${esc(x.linkPage)}.html">${esc(x.linkText || '前往')}</a></p>` : ''}</section>`
  }/*ENTRY-END*/;
