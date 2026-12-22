// VERI render item web:card-list（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'card-list';
export const entry =
/*ENTRY-BEGIN*/{
    label: '卡片清單', variants: ['standard', 'tint', 'compact', 'material'], slots: ['title', 'cards'],
    defaults: {"cards":[{"body":"厚磅帆布與交叉車縫補強，內袋可放 13 吋筆電，背兩年車縫也不鬆線，壞了找得到零件修。","heading":"湖青帆布袋","label":"熱門","meta":"NT$680・限量 30"},{"body":"出窯後靜置一天再逐個檢查釉面與把手接縫，沒過關的不打折混賣，價格組成寫在商品頁。","heading":"手工陶杯","label":"工坊","meta":"NT$480・霧面釉 320ml"},{"body":"A5 方格內頁可攤平書寫，磚紅布面書衣耐磨，用完可換內芯繼續用，不用整本丟掉。","heading":"磚紅方格筆記本","label":"文具","meta":"NT$320・可換內芯"}],"title":"本週選物卡片"},
    render: (s, x) => `<section class="sec card-list" id="${s.id}"><h2>${esc(x.title)}</h2><div class="cards">${list(x.cards, c => `<article class="card"><p class="card-label">${esc(c.label)}</p><h3>${esc(c.heading)}</h3><p>${esc(c.body)}</p><p class="card-meta">${esc(c.meta)}</p></article>`)}</div></section>`
  }/*ENTRY-END*/;
