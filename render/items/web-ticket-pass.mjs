// VERI render item web:ticket-pass（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'ticket-pass';
export const entry =
/*ENTRY-BEGIN*/{
    label: '票券入場券', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'holder', 'items'],
    defaults: {"holder":"林小安","items":[{"category":"演出","code":"TKT-20270320-A01","date":"2027-03-20","name":"春季音樂祭 一日票","seat":"自由入場（建議 12:30 前到）","status":"valid","time":"13:00","venue":"河濱公園主舞台"},{"category":"展覽","code":"TKT-20270214-B02","date":"2027-02-14","name":"設計展覽 雙人票","seat":"展廳入口（雙人同行）","status":"valid","time":"10:00","venue":"市立美術館"},{"category":"演出","code":"TKT-20261231-C03","date":"2026-12-31","name":"跨年晚會 入場券","seat":"A 區 12 排 8 號","status":"used","time":"19:00","venue":"市民廣場"}],"note":"示範票券：出貨前接真實售票系統，票號勿公開分享。入場出示 QR 即可，不用列印。","title":"我的票券・2 張可使用"},
    render: (s, x) => `<section class="sec ticket-sec" id="${s.id}" data-wfs-ticket>`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="ticket-holder">持票人 <b>${esc(x.holder)}</b></p>`
      + `<ul class="ticket-list">${list(x.items, it =>
          `<li class="ticket-item is-${esc(it.status)}" data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + it.venue + ' ' + it.category)}">`
          + `<div class="ticket-main"><span class="filter-meta">${esc(it.category)}・${esc(it.date)} ${esc(it.time)}</span><b>${esc(it.name)}</b>`
          + `<span class="ticket-venue">${esc(it.venue)}・${esc(it.seat)}</span>`
          + `<span class="ticket-state">${{ valid: '可使用', used: '已使用', expired: '已過期' }[it.status] ?? esc(it.status)}</span></div>`
          + `<div class="ticket-code-box"><span class="ticket-code" data-code="${esc(it.code)}">••••••••</span>`
          + `<span class="ticket-actions"><button type="button" class="ticket-toggle" aria-pressed="false">顯示票號</button>`
          + `<button type="button" class="ticket-copy" data-code="${esc(it.code)}"${it.status !== 'valid' ? ' disabled' : ''}>複製票號</button></span></div></li>`)}</ul>`
      + `<p class="ticket-status note" role="status" aria-live="polite">票號預設遮蔽，入場時再顯示；請勿截圖公開分享。</p></section>`
  }/*ENTRY-END*/;
