// VERI render item web:sort-bar（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'sort-bar';
export const entry =
/*ENTRY-BEGIN*/{
    label: '排序與結果數列', slots: ['count', 'selected', 'sortOptions'],
    defaults: { count: 6, selected: 'featured', sortOptions: [
      { id: 'featured', label: '綜合推薦' }, { id: 'price-asc', label: '價格低到高' },
      { id: 'price-desc', label: '價格高到低' }, { id: 'newest', label: '最新上架' }] },
    render: (s, x) => {
      const opts = Array.isArray(x.sortOptions) ? x.sortOptions : [];
      const count = Math.max(0, Number(x.count ?? 0)), state = count === 0 ? '無結果' : '正常';
      const sel = x.selected || opts[0]?.id || '';
      return `<section class="sec cm-root" id="${s.id}"><div class="cm-comp cm-sort-bar" data-component="sort-bar" data-state="${state}">`
        + `<p class="cm-sort-count" data-sort-count aria-live="polite">${count === 0 ? '目前無符合條件商品（0 件）' : `共顯示 ${count} 件商品`}</p>`
        + `<div class="cm-sort-ctrl"><label class="cm-sort-label" for="${s.id}-select">排序方式</label>`
        + `<select id="${s.id}-select" class="cm-input cm-select" data-sort-select>`
        + listM(opts, o => `<option value="${escM(o.id)}" ${o.id === sel ? 'selected' : ''}>${escM(o.label)}</option>`)
        + '</select></div></div></section>';
    }
  }/*ENTRY-END*/;
