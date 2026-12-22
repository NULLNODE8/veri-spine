// VERI render item web:member-tiers（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'member-tiers';
export const entry =
/*ENTRY-BEGIN*/{
    label: '會員等級點數', variants: ['standard', 'compact'], slots: ['title', 'note', 'pointsName', 'earnRule', 'redeemRule', 'tiers'],
    defaults: { title: '會員等級與點數', note: '等級門檻與點數規則為示範值，出貨前換成真實制度。',
      pointsName: '點', earnRule: '消費每滿 NT$100 累積 1 點', redeemRule: '每 100 點折抵 NT$100',
      tiers: [
        { name: '一般會員', threshold: 0, pointsRate: '1 倍', perks: '生日禮、訂單查詢', current: 'yes' },
        { name: '銀卡會員', threshold: 10000, pointsRate: '1.2 倍', perks: '免運門檻降低、優先預購', current: 'no' },
        { name: '金卡會員', threshold: 30000, pointsRate: '1.5 倍', perks: '專屬折扣、活動優先名額', current: 'no' }] },
    render: (s, x) => `<section class="sec tiers" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="tier-rules"><span>${esc(x.earnRule)}</span><span>${esc(x.redeemRule)}</span></p>`
      + `<ol class="tier-list">${list(x.tiers, t => `<li class="tier-card${t.current === 'yes' ? ' is-current' : ''}">`
          + `<p class="tier-threshold">累積消費 ${money(t.threshold)} 起</p><h3>${esc(t.name)}${t.current === 'yes' ? '<span class="tier-current">目前等級</span>' : ''}</h3>`
          + `<p class="tier-rate">點數 ${esc(t.pointsRate)}${x.pointsName ? '（' + esc(x.pointsName) + '）' : ''}</p>`
          + (t.perks ? `<p class="tier-perks">${esc(t.perks)}</p>` : '') + `</li>`)}</ol></section>`
  }/*ENTRY-END*/;
