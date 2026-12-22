// VERI render item web:support-chat（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'support-chat';
export const entry =
/*ENTRY-BEGIN*/{
    label: '客服聊天入口', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'agentName', 'hours', 'greeting', 'placeholder', 'endpoint', 'items'],
    defaults: {"agentName":"客服阿哲","endpoint":"","greeting":"您好，我是阿哲。查訂單請附訂單編號，退換貨請附購買日期，我直接幫您處理。","hours":"週一至週五 09:00–18:00（國定假日休息）","items":[{"text":"查詢訂單進度"},{"text":"退換貨怎麼申請？運費誰出？"},{"text":"帆布袋尺寸怎麼量？"},{"text":"點數 1,280 點能換什麼？"}],"note":"示範入口：未設 endpoint 時訊息只在本機顯示，不會真的送到客服。","placeholder":"輸入訊息，例：訂單 DEMO-20261221-001 到哪了？","title":"客服中心・通常 10 分鐘內回覆"},
    render: (s, x) => `<section class="sec support-sec" id="${s.id}" data-wfs-support data-endpoint="${esc(x.endpoint || '')}">`
      + `<div class="support-head"><span class="support-avatar" aria-hidden="true">${esc(String(x.agentName || '客').slice(0, 1))}</span>`
      + `<div><h2>${esc(x.title)}</h2><p class="filter-meta">${esc(x.agentName)}・${esc(x.hours)}</p></div>`
      + `<button type="button" class="support-toggle" aria-expanded="true" aria-controls="${s.id}-panel">收合</button></div>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="support-panel" id="${s.id}-panel"><div class="support-msgs" role="log" aria-live="polite" aria-label="客服對話">`
      + `<p class="support-msg is-agent"><b>${esc(x.agentName)}</b><span>${esc(x.greeting)}</span></p></div>`
      + `<p class="support-quick">${list(x.items, it => `<button type="button" class="support-chip">${esc(it.text)}</button>`)}</p>`
      + `<form class="support-form"><label class="support-label"><span>訊息</span>`
      + `<input class="support-input" type="text" placeholder="${esc(x.placeholder)}" autocomplete="off" maxlength="500"></label>`
      + `<button type="submit" class="cta cta-inline support-send">送出</button></form>`
      + `<p class="support-status note" role="status" aria-live="polite">${x.endpoint ? '' : '示範模式：訊息不會真的送出。'}</p></div></section>`
  }/*ENTRY-END*/;
