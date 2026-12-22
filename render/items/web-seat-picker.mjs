// VERI render item web:seat-picker（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'seat-picker';
export const entry =
/*ENTRY-BEGIN*/{
    label: '座位選擇', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'screenLabel', 'maxSelect', 'endpoint', 'items'],
    defaults: { title: '選擇座位', note: '示範座位圖：出貨前接真實場館座位與即時售出狀態。',
      screenLabel: '舞台方向', maxSelect: 4, endpoint: '', items: [
      ...['A', 'B', 'C'].flatMap(row => [1, 2, 3, 4, 5, 6, 7, 8].map(n => ({
        label: row + n, row, price: row === 'A' ? 1200 : row === 'B' ? 900 : 600,
        status: (row === 'A' && (n === 3 || n === 4)) || (row === 'B' && n === 6) ? 'taken'
          : (row === 'C' && (n === 1 || n === 8)) ? 'accessible' : 'available' })))] },
    render: (s, x) => {
      const rows = [...new Set((x.items ?? []).map(i => i.row))];
      return `<section class="sec seat-sec" id="${s.id}" data-wfs-seat data-endpoint="${esc(x.endpoint || '')}" data-max="${Number(x.maxSelect ?? 4)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="seat-screen">${esc(x.screenLabel)}</p>`
      + `<div class="seat-map" role="group" aria-label="座位圖，最多選 ${Number(x.maxSelect)} 個">`
      + list(rows, row => `<div class="seat-row"><span class="seat-row-label">${esc(row)}</span>`
        + list((x.items ?? []).filter(i => i.row === row), it =>
          `<button type="button" class="seat-btn is-${esc(it.status)}" data-label="${esc(it.label)}" data-price="${Number(it.price)}" aria-pressed="false" aria-label="座位 ${esc(it.label)}，${Number(it.price)} 元${it.status === 'taken' ? '，已售出' : it.status === 'accessible' ? '，無障礙座位' : ''}"${it.status === 'taken' ? ' disabled' : ''}>${esc(it.label)}</button>`)
        + `</div>`)
      + `</div><p class="seat-legend"><span>可選</span><span class="is-taken">已售出</span><span class="is-accessible">無障礙</span><span class="is-chosen">已選</span></p>`
      + `<p class="seat-summary" aria-live="polite">尚未選座位（最多 ${Number(x.maxSelect)} 個）</p>`
      + `<button type="button" class="cta cta-inline seat-confirm" disabled>確認座位</button>`
      + `<p class="seat-status note" role="status" aria-live="polite">${x.endpoint ? '選好座位後確認送出。' : '示範模式：確認座位不會真的訂票或扣款。'}</p></section>`;
    }
  }/*ENTRY-END*/;
