// VERI render item web:member-center（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'member-center';
export const entry =
/*ENTRY-BEGIN*/{
    label: '會員中心面板', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'memberName', 'tier', 'points', 'items'],
    defaults: {"items":[{"category":"訂單","detail":"1 筆運送中，預計 12/23 送達；退換貨進度也在這裡","label":"我的訂單","linkPage":"","status":"available"},{"category":"點數","detail":"1,280 點可用，300 點換免運券、800 點折 NT$100","label":"點數紀錄","linkPage":"","status":"available"},{"category":"優惠","detail":"金卡免運券已領，12/25 到期，結帳自動折抵","label":"專屬優惠","linkPage":"","status":"done"},{"category":"優惠","detail":"生日當月解鎖 NT$200 折價券，屆時通知中心會提醒","label":"生日禮","linkPage":"","status":"locked"}],"memberName":"林小安","note":"示範資料：出貨前接真實會員帳號與點數來源。點數 1,280 點，2027/06/30 到期。","points":1280,"tier":"金卡會員（2026 年消費 NT$18,460）","title":"會員中心"},
    render: (s, x) => `<section class="sec member-sec" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="member-profile"><span class="member-avatar" aria-hidden="true">${esc(String(x.memberName || '會').slice(0, 1))}</span>`
      + `<div class="member-who"><b>${esc(x.memberName)}</b><span class="filter-meta">${esc(x.tier)}</span></div>`
      + `<p class="member-points"><b>${Number(x.points ?? 0).toLocaleString('zh-TW')}</b><span>點</span></p></div>`
      + `<ul class="member-menu">${list(x.items, it =>
          `<li class="member-item is-${esc(it.status)}" data-category="${esc(it.category)}" data-search="${esc(it.label + ' ' + it.detail + ' ' + it.category)}">`
          + `<div class="member-item-body"><b>${esc(it.label)}</b><span class="filter-meta">${esc(it.category)}</span><p>${esc(it.detail)}</p></div>`
          + `<span class="member-state">${it.status === 'done' ? '已領取' : it.status === 'locked' ? '尚未解鎖' : '可使用'}</span>`
          + (it.linkPage && it.status !== 'locked' ? `<a class="member-link" href="${esc(it.linkPage)}.html">前往</a>` : '')
          + `</li>`)}</ul></section>`
  }/*ENTRY-END*/;
