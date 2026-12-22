// VERI render item web:article-list（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'article-list';
export const entry =
/*ENTRY-BEGIN*/{
    label: '文章列表', slots: ['title', 'posts'],
    defaults: {"posts":[{"date":"2026-12-18","excerpt":"背了兩年的湖青帆布袋還沒鬆線，關鍵在車縫與磅數，這篇一次說清。","href":"blog-canvas-bag.html","minutes":6,"title":"帆布袋怎麼挑：厚度、內袋與肩背長度"},{"date":"2026-12-11","excerpt":"出窯不是結束，逐個檢查釉面與把手接縫，沒過關的不打折混賣。","href":"blog-ceramic-cup.html","minutes":5,"title":"一隻陶杯，從拉坯到上架要過幾關"},{"date":"2026-12-04","excerpt":"材料、窯費、工錢、運費各占多少，攤開來算給你看。","href":"blog-price-breakdown.html","minutes":4,"title":"價格說得清楚：我們怎麼拆 NT$480"},{"date":"2026-11-27","excerpt":"鄰居阿嬤說東西要耐用才有人回來買，這句話成了我們的選物原則。","href":"blog-dihua-one-year.html","minutes":7,"title":"迪化店開幕一年，老街教我們的事"}],"title":"山霧筆記"},
    render: (s, x) => `<section class="sec article-list" id="${s.id}"><h2>${esc(x.title)}</h2><div class="post-list">${list(x.posts, po => `<article class="post-card"><p class="post-meta"><time>${esc(po.date)}</time><span>約 ${po.minutes} 分鐘</span></p><h3><a href="${esc(po.href)}">${esc(po.title)}</a></h3><p>${esc(po.excerpt)}</p></article>`)}</div></section>`
  }/*ENTRY-END*/;
