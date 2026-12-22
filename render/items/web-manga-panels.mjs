// VERI render item web:manga-panels（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'manga-panels';
export const entry =
/*ENTRY-BEGIN*/{
    label: '漫畫分鏡', slots: ['title', 'panels'],
    defaults: {"panels":[{"body":"小安把訂單一筆筆對過末五碼，核銷完成的才進包裝區。","title":"上午・對單"},{"body":"陶杯逐個看釉面，帆布袋拉鍊來回拉三次，沒問題才貼標籤。","title":"中午・檢查"},{"body":"易碎品先包蜂巢紙，再放進紙箱，空隙用回收紙團填滿。","title":"下午・包裝"},{"body":"包裹上車前拍一張合照存檔，客人問進度時查得到。","title":"傍晚・出貨"}],"title":"寄出前的一天"},
    render: (s, x) => `<section class="sec manga" id="${s.id}"><h2>${esc(x.title)}</h2><div class="panels">${list(x.panels, (pn, i) => `<article class="panel p${i % 3}"><b>${esc(pn.title)}</b><p>${esc(pn.body)}</p></article>`)}</div></section>`
  }/*ENTRY-END*/;
