// VERI render item web:vertical-signage（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'vertical-signage';
export const entry =
/*ENTRY-BEGIN*/{
    label: '直式招牌', slots: ['title', 'body'],
    defaults: {"body":"台北迪化店，週二至週日 10:30–19:30。老街裡的小店，賣耐用的日常用品，也辦手作體驗。","title":"山霧選物"},
    render: (s, x) => `<section class="sec signage" id="${s.id}"><h1 class="sign-v">${esc(x.title)}</h1><p class="sign-body">${esc(x.body)}</p></section>`
  }/*ENTRY-END*/;
