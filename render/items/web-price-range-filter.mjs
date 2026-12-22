// VERI render item web:price-range-filter（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'price-range-filter';
export const entry =
/*ENTRY-BEGIN*/{
    label: '價格區間篩選', slots: ['min', 'max', 'buckets'],
    defaults: { min: '', max: '', buckets: [
      { id: 'b1', label: 'NT$500 以下', min: 0, max: 500 },
      { id: 'b2', label: 'NT$500–1,000', min: 500, max: 1000 },
      { id: 'b3', label: 'NT$1,001–1,500', min: 1001, max: 1500 },
      { id: 'b4', label: 'NT$1,501 以上', min: 1501, max: 99999 }] },
    render: (s, x) => {
      const applied = (x.min !== '' && x.min != null) || (x.max !== '' && x.max != null);
      const state = applied ? '已套用' : '正常';
      return `<section class="sec cm-root" id="${s.id}"><div class="cm-comp cm-price-filter" data-component="price-range-filter" data-state="${state}">`
        + `<div class="cm-pf-head"><span class="cm-pf-title">價格區間篩選</span><span class="cm-tag" data-pf-state-tag>${state}</span></div>`
        + `<div class="cm-pf-buckets" role="group" aria-label="快速價格區間">`
        + listM(x.buckets, b => `<button type="button" class="cm-btn cm-btn-ghost cm-bucket-btn" data-pf-bucket="${escM(b.id)}" data-min="${Number(b.min)}" data-max="${Number(b.max)}" aria-pressed="false">${escM(b.label)}</button>`)
        + `</div><div class="cm-pf-custom">`
        + `<div class="cm-pf-field"><label for="${s.id}-min">最低價（NT$）</label><input id="${s.id}-min" class="cm-input" type="number" min="0" step="10" placeholder="0" value="${escM(x.min ?? '')}" data-pf-min></div>`
        + `<div class="cm-pf-field"><label for="${s.id}-max">最高價（NT$）</label><input id="${s.id}-max" class="cm-input" type="number" min="0" step="10" placeholder="2000" value="${escM(x.max ?? '')}" data-pf-max></div>`
        + `<div class="cm-pf-btns"><button type="button" class="cm-btn cm-btn-outline" data-pf-apply>套用篩選</button>`
        + `<button type="button" class="cm-btn cm-btn-ghost" data-pf-clear>清除</button></div></div>`
        + `<p class="cm-pf-status" data-pf-status aria-live="polite">${applied ? '已套用價格限制' : '未套用價格限制'}</p></div></section>`;
    }
  }/*ENTRY-END*/;
