// VERI render item web:countdown-banner（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'countdown-banner';
export const entry =
/*ENTRY-BEGIN*/{
    label: '倒數橫幅', slots: ['label', 'deadline', 'note', 'targetAt', 'timezone', 'expiredLabel', 'expiredNote', 'cta', 'linkPage'],
    defaults: {"cta":"看group-buy清單","deadline":"2026/12/28 23:59","expiredLabel":"已截止","expiredNote":"這一團已經結束，下一團 1/12 開放，開放時會在公告與電子報通知。","label":"年末group-buy截止倒數","linkPage":"","note":"額滿提前關團，截止後 1/5 起依序出貨","targetAt":"2026-12-28T23:59:00+08:00","timezone":"Asia/Taipei"},
    render: (s, x) => `<section class="sec countdown" id="${s.id}" data-wfs-countdown data-target="${esc(x.targetAt || '')}"`
      + ` data-expired-label="${esc(x.expiredLabel || '已截止')}" data-expired-note="${esc(x.expiredNote || '')}">`
      + `<p class="cd-label" data-cd-label>${esc(x.label)}</p>`
      + `<div class="cd-units" role="timer" aria-label="${esc(x.label)}，目標 ${esc(x.deadline)} ${esc(x.timezone || '')}">`
      + ['天', '時', '分', '秒'].map((u, i) => `<span class="cd-unit"><b data-cd-part="${i}">--</b><small>${u}</small></span>`).join('')
      + `</div><p class="cd-deadline">${esc(x.deadline)}${x.timezone ? '（' + esc(x.timezone) + '）' : ''}</p>`
      + `<p class="cd-note" data-cd-note>${esc(x.note)}</p>`
      + (x.cta && x.linkPage ? `<p class="cd-cta" data-cd-cta hidden><a class="cta cta-inline" href="${esc(x.linkPage)}.html">${esc(x.cta)}</a></p>` : '')
      + `</section>`
  }/*ENTRY-END*/;
