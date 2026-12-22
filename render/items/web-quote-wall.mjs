// VERI render item web:quote-wall（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'quote-wall';
export const entry =
/*ENTRY-BEGIN*/{
    label: '引言牆', slots: ['title', 'quotes'], variants: ['standard','serif','center','long','reply','inline','nested'],
    defaults: {"quotes":[{"text":"帆布袋背了兩年，車縫一點沒鬆，內袋放筆電剛剛好。","who":"阿哲・台北"},{"text":"陶杯有小瑕疵，拍照傳過去隔天就寄新的來，運費還他們出。","who":"小葵・台中"},{"text":"價格組成寫得清清楚楚，買之前就知道錢花在哪，不用猜。","who":"Mandy・高雄"},{"text":"group-buy下單自己填末五碼就好，不用再私訊等回覆，半夜也能買。","who":"志遠・新竹"}],"title":"客人怎麼說"},
    render: (s, x) => `<section class="sec quotes quote-v-${esc(s.variant || 'standard')}" id="${s.id}"><h2>${esc(x.title)}</h2><div class="quote-grid">${list(x.quotes, q => s.variant === 'inline'
      ? `<p class="quote-inline"><span class="quote-inline-mark">「${esc(q.text)}」</span>——${esc(q.who)}</p>`
      : `<blockquote class="quote" data-depth="${Math.min(2, Math.max(1, Number(q.depth) || 1))}"><p>${esc(q.text)}</p><footer>${esc(q.who)}</footer></blockquote>`)}</div></section>`
  }/*ENTRY-END*/;
