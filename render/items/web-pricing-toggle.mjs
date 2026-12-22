// VERI render item web:pricing-toggle（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'pricing-toggle';
export const entry =
/*ENTRY-BEGIN*/{
    label: '方案月繳/年繳切換', slots: ['title', 'monthlyLabel', 'yearlyLabel', 'yearlyNote', 'plans'],
    defaults: {"monthlyLabel":"月繳","plans":[{"cta":"免費開始","featured":"no","linkPage":"","monthly":0,"name":"基本","note":"免費加入，購物累積點數，每 100 點折 NT$100","yearly":0},{"cta":"選進階","featured":"yes","linkPage":"","monthly":299,"name":"進階","note":"每月免運券兩張、新品優先購買、生日禮","yearly":2990},{"cta":"選團隊","featured":"no","linkPage":"","monthly":899,"name":"團隊","note":"五人共享進階權益，另有專人協助團購group-buy","yearly":8990}],"title":"會員方案","yearlyLabel":"年繳","yearlyNote":"年繳約省兩個月：進階年繳 NT$2,990，團隊年繳 NT$8,990。"},
    render: (s, x) => `<section class="sec pricing-toggle" id="${s.id}" data-wfs-pricing><h2>${esc(x.title)}</h2>`
      + `<div class="billing-toggle" role="group" aria-label="繳費週期">`
      + `<button type="button" data-billing="monthly" aria-pressed="true">${esc(x.monthlyLabel || '月繳')}</button>`
      + `<button type="button" data-billing="yearly" aria-pressed="false">${esc(x.yearlyLabel || '年繳')}</button></div>`
      + `<p class="note billing-note" data-billing-note hidden>${esc(x.yearlyNote || '')}</p>`
      + `<div class="plans">${list(x.plans, pl => `<article class="plan${pl.featured === 'yes' ? ' is-featured' : ''}">`
        + (pl.featured === 'yes' ? '<p class="plan-badge">推薦</p>' : '')
        + `<b>${esc(pl.name)}</b>`
        + `<div class="plan-price"><span data-price data-monthly="${Number(pl.monthly) || 0}" data-yearly="${Number(pl.yearly) || 0}">${money(pl.monthly)}</span><small data-period>／月</small></div>`
        + `<p>${esc(pl.note)}</p>`
        + (pl.cta ? (pl.linkPage
          ? `<a class="cta cta-inline" href="${esc(pl.linkPage)}.html">${esc(pl.cta)}</a>`
          : `<button type="button" class="cta cta-inline">${esc(pl.cta)}</button>`) : '')
        + `</article>`)}</div></section>`
  }/*ENTRY-END*/;
