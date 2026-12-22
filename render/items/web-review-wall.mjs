// VERI render item web:review-wall（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'review-wall';
export const entry =
/*ENTRY-BEGIN*/{
    label: '評論推薦牆', slots: ['title', 'note', 'reviews'],
    defaults: {"note":"以下為示範評論，出貨前換成經同意公開的真實回饋並保留來源。","reviews":[{"category":"group-buy","name":"許雅婷","rating":5,"role":"group-buyorganizer","source":"Threads 私訊","text":"客人自己下單填末五碼，我只要核銷，私訊量少一半，晚上終於不用抄訂單。"},{"category":"店家","name":"吳建宏","rating":4,"role":"選物店店長","source":"Google 評論","text":"group-buy頁手機上好操作，結帳步驟很清楚；希望之後能加超商取貨選項。"},{"category":"接案","name":"蔡宜珊","rating":5,"role":"自由接案設計師","source":"Email 回覆","text":"骨架先定版面，改內容不用重排，交付速度快很多，客戶也比較少改來改去。"},{"category":"店家","name":"鄭文凱","rating":5,"role":"咖啡店主","source":"Instagram 私訊","text":"訂閱方案月繳年繳切換很直觀，客人自己就看懂省多少，不用再傳訊息問。"}],"title":"用過的人怎麼說"},
    render: (s, x) => `<section class="sec reviews" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="review-grid">${list(x.reviews, rv => {
          const r = Math.max(0, Math.min(5, Math.round(Number(rv.rating) || 0)));
          return `<article class="review-card"><p class="review-stars" role="img" aria-label="${r} 顆星（滿分 5）">${'★'.repeat(r)}<span class="review-stars-off">${'★'.repeat(5 - r)}</span></p>`
            + `<blockquote><p>${esc(rv.text)}</p></blockquote>`
            + `<footer><b>${esc(rv.name)}</b>${rv.role ? `<span class="review-role">${esc(rv.role)}</span>` : ''}`
            + (rv.source ? `<span class="review-source">來源：${esc(rv.source)}</span>` : '') + `</footer></article>`;
        })}</div></section>`
  }/*ENTRY-END*/;
