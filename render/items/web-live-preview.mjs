// VERI render item web:live-preview（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'live-preview';
export const entry =
/*ENTRY-BEGIN*/{
    label: '直播預告', variants: ['standard', 'dark', 'compact'],
    slots: ['title', 'note', 'host', 'startsAt', 'durationMin', 'platform', 'endpoint', 'items'],
    defaults: {"durationMin":90,"endpoint":"","host":"林小安（選物主編）","items":[{"detail":"先講三件最重要的事：免運門檻、退換辦法、直播限定價","label":"開場與本週重點","time":"20:00"},{"detail":"裝筆電與水壺實背，NT$680 值不值當場驗","label":"湖青帆布袋實測","time":"20:20"},{"detail":"石灰馬克杯 NT$450、磚紅筆記本 NT$320 的挑選重點","label":"陶杯與筆記本","time":"20:50"},{"detail":"留言區提問即時回答，尺寸問題附量測示範","label":"觀眾問答","time":"21:00"}],"note":"示範直播：出貨前換真實時間與頻道，提醒只存本機或送 endpoint。先講價格與庫存，再開箱。","platform":"youtube","startsAt":"2027-01-10T20:00:00+08:00","title":"週五直播：年末選物開箱與問答"},
    render: (s, x) => `<section class="sec live-sec${s.variant === 'dark' ? ' live-dark' : ''}" id="${s.id}" data-wfs-live data-endpoint="${esc(x.endpoint || '')}" data-starts="${esc(x.startsAt)}" data-duration="${Number(x.durationMin ?? 60)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="live-meta"><span class="live-badge">直播預告</span><span>主持 <b>${esc(x.host)}</b></span>`
      + `<span>平台 <b>${esc({ youtube: 'YouTube', instagram: 'Instagram', facebook: 'Facebook', twitch: 'Twitch', website: '官方網站' }[x.platform] ?? x.platform)}</b></span>`
      + `<span>開始 <b>${esc(String(x.startsAt).slice(0, 16).replace('T', ' '))}</b></span><span>約 ${Number(x.durationMin)} 分鐘</span></p>`
      + `<p class="live-count" role="status" aria-live="polite">載入後顯示距離開播時間。</p>`
      + `<ol class="live-agenda">${list(x.items, it =>
          `<li><b>${esc(it.time)}</b><span><strong>${esc(it.label)}</strong>`
          + (it.detail ? `<span class="live-detail">${esc(it.detail)}</span>` : '') + `</span></li>`)}</ol>`
      + `<form class="live-form" naminglidate><label class="bcal-label"><span>提醒信箱</span>`
      + `<input class="live-email" type="email" autocomplete="email" placeholder="you@example.com"></label>`
      + `<label class="wfs-hp" aria-hidden="true">請勿填寫<input class="live-honeypot" name="_hp" tabindex="-1" autocomplete="off"></label>`
      + `<button type="submit" class="cta cta-inline live-remind" aria-pressed="false">開播提醒我</button></form>`
      + `<p class="live-status note" role="status" aria-live="polite">${x.endpoint ? '填信箱後送出，開播前寄提醒。' : '示範模式：提醒只存本機，不真的寄信。'}</p></section>`
  }/*ENTRY-END*/;
