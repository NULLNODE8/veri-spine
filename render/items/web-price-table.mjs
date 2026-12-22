// VERI render item web:price-table（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'price-table';
export const entry =
/*ENTRY-BEGIN*/{
    label: '價格表', slots: ['title', 'plans'],
    defaults: {"plans":[{"name":"基本","note":"免費加入，購物累積點數，每 100 點折 NT$100","price":"NT$0"},{"name":"進階","note":"每月免運券兩張、新品優先購買、生日禮","price":"NT$299／月"},{"name":"團隊","note":"五人共享進階權益，另有專人協助團購group-buy","price":"NT$899／月"}],"title":"會員方案"},
    render: (s, x) => `<section class="sec pricing" id="${s.id}"><h2>${esc(x.title)}</h2><div class="plans">${list(x.plans, pl => `<article class="plan"><b>${esc(pl.name)}</b><div class="plan-price">${esc(pl.price)}</div><p>${esc(pl.note)}</p></article>`)}</div></section>`
  }/*ENTRY-END*/;
