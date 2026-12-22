// VERI render item web:badge-wall（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'badge-wall';
export const entry =
/*ENTRY-BEGIN*/{
    label: '積分徽章牆', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"category":"購物","detail":"2026/03/14 完成第一筆訂單（石灰馬克杯 NT$450）","icon":"★","name":"首次下單","progress":100,"status":"earned"},{"category":"日常","detail":"已連續簽到 4 天，再 3 天得 50 點","icon":"●","name":"連續簽到","progress":57,"status":"progress"},{"category":"互動","detail":"已留 3 則評論，再 7 則解鎖；評論須附實拍照片","icon":"▲","name":"評論達人","progress":30,"status":"locked"},{"category":"會員","detail":"2026/03 入會滿一年，金卡資格延續至 2027 年底","icon":"◆","name":"年度會員","progress":100,"status":"earned"}],"note":"示範成就：出貨前接真實積分與徽章來源。進度寫明還差多少，不用猜。","title":"成就徽章・已獲得 2 枚"},
    render: (s, x) => {
      const items = x.items ?? [];
      const earned = items.filter(i => i.status === 'earned').length;
      return `<section class="sec badge-sec" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<p class="badge-summary">已獲得 <b>${earned}</b> / ${items.length} 枚徽章</p>`
        + `<ul class="badge-grid">${list(items, it =>
            `<li class="badge-item is-${esc(it.status)}" data-category="${esc(it.category)}" data-search="${esc(it.name + ' ' + it.detail + ' ' + it.category)}">`
            + `<span class="badge-icon" aria-hidden="true">${esc(it.icon || '★')}</span>`
            + `<b>${esc(it.name)}</b><span class="filter-meta">${esc(it.category)}</span><p>${esc(it.detail)}</p>`
            + `<span class="badge-state">${it.status === 'earned' ? '已獲得' : it.status === 'progress' ? '進行中 ' + Number(it.progress ?? 0) + '%' : '尚未解鎖'}</span>`
            + (it.status === 'progress' ? `<span class="badge-bar" role="progressbar" aria-valuenow="${Number(it.progress ?? 0)}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(it.name)}進度"><i style="transform:scaleX(${Number(it.progress ?? 0) / 100})"></i></span>` : '')
            + `</li>`)}</ul></section>`;
    }
  }/*ENTRY-END*/;
