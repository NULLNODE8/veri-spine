// VERI render item web:pagination（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'pagination';
export const entry =
/*ENTRY-BEGIN*/{
    label: '分頁', slots: ['label', 'page', 'totalPages'],
    defaults: { label: '商品清單分頁', page: 2, totalPages: 5 },
    render: (s, x) => {
      const total = Math.max(1, Math.floor(Number(x.totalPages) || 1));
      const cur = Math.min(total, Math.max(1, Math.floor(Number(x.page) || 1)));
      let nums = [];
      for (let i = 1; i <= total; i++) nums.push(i);
      if (total > 7) nums = [...new Set([1, cur - 1, cur, cur + 1, total].filter(n => n >= 1 && n <= total))].sort((a, b) => a - b);
      return `<section class="sec cb-root cb-pager" id="${s.id}"><nav aria-label="${escC(x.label)}" data-cb-pager data-total="${total}">`
        + `<button type="button" class="cb-btn" data-cb-page="prev" ${cur <= 1 ? 'disabled' : ''}>上一頁</button>`
        + listC(nums, n => `<button type="button" class="cb-btn cb-page-num${n === cur ? ' is-cur' : ''}" data-cb-page="${n}" aria-current="${n === cur ? 'page' : 'false'}">${n}</button>`)
        + `<button type="button" class="cb-btn" data-cb-page="next" ${cur >= total ? 'disabled' : ''}>下一頁</button>`
        + `<span class="cb-small" data-cb-page-status>第 ${cur}／${total} 頁</span></nav></section>`;
    }
  }/*ENTRY-END*/;
