// search-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { renderInput } from './input-node-render.mjs';
import { SEARCH_NODE } from '../web/search-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const SEARCH_TOKEN_THEMES = {
  '冷石灰森林綠': { '--search-bg': '#ffffff', '--search-ink': '#1d2420',
    '--search-muted': '#55615a', '--search-accent': '#2e5c3f', '--search-on-accent': '#ffffff',
    '--search-border': '#b9beb2', '--search-radius': '999px', '--search-chip-bg': '#f4f5f1' },
  '湖青磚紅': { '--search-bg': '#fffdf8', '--search-ink': '#1e2a2b',
    '--search-muted': '#5d6b6c', '--search-accent': '#a75154', '--search-on-accent': '#ffffff',
    '--search-border': '#cfc6b4', '--search-radius': '8px', '--search-chip-bg': '#f6f3ec' },
};
export const searchTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* 已套用篩選總數（clear 槽顯示與計數共用，單一真值） */
export const countAppliedFilters = (data = {}) =>
  (data.filterGroups ?? []).reduce((n, g) => n + (g.selected ?? []).length, 0);

/* ---------- 渲染：同一節點組 variant ---------- */
let uidSeq = 0;

export function renderSearch(data = {}, { variant = 'simple', state = 'idle' } = {}) {
  if (!SEARCH_NODE.variants.includes(variant))
    throw new Error(`search variant「${variant}」不在白模型（${SEARCH_NODE.variants.join('/')}），先入庫註冊再用`);
  if (!SEARCH_NODE.states.includes(state))
    throw new Error(`search state「${state}」不在白模型（${SEARCH_NODE.states.join('/')}），先入庫註冊再用`);
  const hasField = variant !== 'toolbar' || !!data.label;
  if (hasField && !data.label)
    throw new Error('search label 必填（E2，經 input 節點），placeholder 不代替 label');
  const id = data.id ?? `search-${++uidSeq}`;
  // 已套用計數只算看得見的 filter 槽（simple/with-suggest 不顯示隱藏篩選的清除計數）
  const applied = (variant === 'with-filter' || variant === 'toolbar')
    ? countAppliedFilters(data) : 0;
  const suggestions = (data.suggestions ?? []).slice(0, 8); // suggest ≤8（E4）
  const suggestOpen = variant === 'with-suggest' && state === 'idle' && suggestions.length > 0;
  const active = Number.isInteger(data.activeSuggestion)
    && data.activeSuggestion >= 0 && data.activeSuggestion < suggestions.length
    ? data.activeSuggestion : -1;

  // field 槽：嵌 input search variant；with-suggest 注入 combobox aria（E2 APG）
  let field = '';
  if (hasField) {
    field = renderInput(
      { id: `${id}-field`, label: data.label, value: data.value ?? '',
        placeholder: data.placeholder ?? '' },
      // loading 由母節點 aria-busy＋state 槽承擔，不借 input loading（其 suffix 文案是驗證中）
      { variant: 'search', state: 'default' });
    if (variant === 'with-suggest')
      field = field.replace('<input class="input-field"',
        `<input class="input-field" role="combobox" aria-expanded="${suggestOpen}"`
        + ` aria-controls="${id}-suggest" aria-autocomplete="list"`
        + (active >= 0 ? ` aria-activedescendant="${id}-suggest-${active}"` : ''));
    const submit = data.submitLabel
      ? `<button type="submit" class="search-submit" data-event="submit">${esc(data.submitLabel)}</button>` : '';
    field = `<div class="search-field" data-node="search.field">${field}${submit}</div>`;
  }

  // suggest 槽：listbox/option（E2 APG），meta 照 M3 category labels
  const suggest = suggestOpen
    ? `<ul class="search-suggest" data-node="search.suggest" id="${id}-suggest" role="listbox"`
      + ` aria-label="${esc(data.label)}建議">${suggestions.map((s, i) =>
        `<li class="search-suggest-item${i === active ? ' is-active' : ''}" id="${id}-suggest-${i}"`
        + ` role="option" aria-selected="${i === active}" data-event="suggest-select"`
        + ` data-value="${esc(s.id ?? s.label)}"><span>${esc(s.label)}</span>`
        + (s.meta ? `<span class="search-suggest-meta">${esc(s.meta)}</span>` : '')
        + '</li>').join('')}</ul>` : '';

  // filter 槽：組 ≤4（E4）、選項 ≤8（E3），chip toggle aria-pressed（E2 APG）
  const filter = (variant === 'with-filter' || variant === 'toolbar')
    && (data.filterGroups ?? []).length
    ? `<div class="search-filter" data-node="search.filter">${(data.filterGroups ?? []).slice(0, 4).map(g => {
        const selected = new Set(g.selected ?? []);
        return `<fieldset class="search-filter-group"><legend>${esc(g.label)}</legend>`
          + `<div class="search-chips">${(g.options ?? []).slice(0, 8).map(o => {
              const on = selected.has(o.id ?? o.label);
              return `<button type="button" class="search-chip${on ? ' is-on' : ''}"`
                + ` data-event="filter-change" data-group="${esc(g.id ?? g.label)}"`
                + ` data-value="${esc(o.id ?? o.label)}" aria-pressed="${on}">`
                + `${on ? '<span aria-hidden="true">✓ </span>' : ''}${esc(o.label)}`
                + (o.count != null ? `<span class="search-chip-count">${esc(o.count)}</span>` : '')
                + '</button>';
            }).join('')}</div></fieldset>`;
      }).join('')}</div>` : '';

  // sort 槽：嵌 input select variant，選項 ≤5（E3 sort-bar）
  const sort = (variant === 'with-filter' || variant === 'toolbar')
    && (data.sortOptions ?? []).length
    ? `<div class="search-sort" data-node="search.sort">${renderInput(
        { id: `${id}-sort`, label: '排序', value: data.sortSelected ?? data.sortOptions[0]?.id,
          options: data.sortOptions.slice(0, 5).map(o => ({ value: o.id ?? o.label, label: o.label })) },
        { variant: 'select' })}</div>` : '';

  // result-count＋clear 槽：有值或已套用篩選才給清除全部（E2 Ant 精神）
  const count = data.resultCount != null
    ? `<p class="search-count" data-node="search.result-count" role="status">`
      + (data.totalCount != null
        ? `共 ${esc(data.resultCount)} / ${esc(data.totalCount)} 件`
        : `共 ${esc(data.resultCount)} 件`) + '</p>' : '';
  const clear = (data.value || applied > 0)
    ? `<button type="button" class="search-clear" data-node="search.clear" data-event="clear-all">`
      + `清除全部${applied > 0 ? `（已套用 ${applied} 個篩選）` : ''}</button>` : '';
  const meta = count || clear ? `<div class="search-meta">${count}${clear}</div>` : '';

  // state 槽：空/載入/無結果互斥；無結果必給下一步（E3 dietary note）
  const stateHtml = state === 'loading'
    ? `<div class="search-state" data-node="search.state" role="status">搜尋中…</div>`
    : state === 'empty'
      ? `<div class="search-state" data-node="search.state"><p>輸入關鍵字開始搜尋</p>`
        + ((data.hotTerms ?? []).length
          ? `<div class="search-chips">${(data.hotTerms ?? []).slice(0, 6).map(t =>
              `<button type="button" class="search-chip" data-event="suggest-select"`
              + ` data-value="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : '')
        + '</div>'
      : state === 'no-results'
        ? `<div class="search-state" data-node="search.state" role="status">`
          + `<p>找不到符合${data.value ? `「${esc(data.value)}」` : ''}的結果，試著放寬關鍵字或清除篩選。</p>`
          + (applied > 0 || data.value
            ? '<button type="button" class="search-clear" data-event="clear-all">清除全部重新搜尋</button>' : '')
          + '</div>' : '';

  return `<form class="search-node is-${variant}" data-node="search" data-variant="${variant}"`
    + ` data-state="${state}" role="search" aria-label="${esc(data.label ?? '搜尋篩選')}"`
    + `${state === 'loading' ? ' aria-busy="true"' : ''}>`
    + field + suggest + filter
    + (sort || meta ? `<div class="search-bar">${sort}${meta}</div>` : '')
    + stateHtml + '</form>';
}

export const SEARCH_CSS = `
.search-node{display:flex;flex-direction:column;gap:12px;color:var(--search-ink,#1d2420);
 --input-bg:var(--search-bg,#fff);--input-ink:var(--search-ink,#1d2420);
 --input-muted:var(--search-muted,#666);--input-accent:var(--search-accent,#2e5c3f);
 --input-border:var(--search-border,#bbb);--input-radius:var(--search-radius,999px);
 --input-field-bg:var(--search-chip-bg,#f4f5f1)}
.search-node .input-optional{display:none}
.search-field{display:flex;gap:8px;align-items:flex-end}
.search-field .input-node{flex:1;min-width:0}
.search-field .input-control{border-radius:var(--search-radius,999px)}
.search-submit{min-height:48px;padding:0 20px;border:0;cursor:pointer;flex:none;
 border-radius:var(--search-radius,999px);background:var(--search-accent,#2e5c3f);
 color:var(--search-on-accent,#fff);font-size:16px;font-weight:700}
.search-suggest{list-style:none;margin:0;padding:4px;background:var(--search-bg,#fff);
 border:1px solid var(--search-border,#bbb);border-radius:12px}
.search-suggest-item{display:flex;justify-content:space-between;align-items:center;gap:12px;
 min-height:44px;padding:0 12px;border-radius:8px;font-size:16px;cursor:pointer}
.search-suggest-item.is-active{background:var(--search-chip-bg,#f4f5f1);font-weight:700}
.search-suggest-meta{font-size:13px;color:var(--search-muted,#666);flex:none}
.search-filter{display:flex;flex-direction:column;gap:12px}
.search-filter-group{border:0;margin:0;padding:0}
.search-filter-group legend{font-size:13px;font-weight:700;padding:0;margin-bottom:6px}
.search-chips{display:flex;flex-wrap:wrap;gap:8px}
.search-chip{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;
 border:1px solid var(--search-border,#bbb);border-radius:999px;cursor:pointer;
 background:var(--search-chip-bg,#f4f5f1);color:var(--search-ink,#1d2420);font-size:16px}
.search-chip.is-on{background:var(--search-accent,#2e5c3f);color:var(--search-on-accent,#fff);
 border-color:var(--search-accent,#2e5c3f);font-weight:700}
.search-chip-count{font-size:13px;opacity:.75}
.search-bar{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}
.search-sort{min-width:160px}
.search-meta{display:flex;gap:12px;align-items:center;margin-left:auto;flex-wrap:wrap}
.search-count{font-size:13px;color:var(--search-muted,#666);margin:0}
.search-clear{min-height:44px;padding:0 12px;border:0;background:transparent;cursor:pointer;
 font-size:13px;font-weight:700;color:var(--search-accent,#2e5c3f)}
.search-state{font-size:16px;line-height:1.6;background:var(--search-chip-bg,#f4f5f1);
 border:1px solid var(--search-border,#bbb);border-radius:12px;padding:16px}
.search-state p{margin:0 0 8px}
.search-state p:last-child{margin-bottom:0}
@media (max-width:640px){
 .search-field{flex-direction:column;align-items:stretch}
 .search-submit{width:100%}
 .search-bar{flex-direction:column;align-items:stretch}
 .search-meta{margin-left:0}
}
`;
