// nav-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { NAV_NODE } from '../web/nav-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const NAV_TOKEN_THEMES = {
  '冷石灰森林綠': { '--nav-bg': '#f4f5f1', '--nav-ink': '#1d2420',
    '--nav-muted': '#55615a', '--nav-accent': '#2e5c3f', '--nav-radius': '12px',
    '--nav-pad': '16px', '--nav-border': '#d8dbd2' },
  '湖青磚紅': { '--nav-bg': '#fffdf8', '--nav-ink': '#1e2a2b',
    '--nav-muted': '#5d6b6c', '--nav-accent': '#a75154', '--nav-radius': '12px',
    '--nav-pad': '16px', '--nav-border': '#e3ddd0' },
};
export const navTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* ---------- 渲染：同一節點組 variant ---------- */
const CAPACITY = { 'topbar': 6, 'sidebar': 30, 'bottom-tabs': 5,
  'breadcrumb': 6, 'tabs': 8, 'pagination': 7, 'footer': 24 };

function renderItem(item, variant, active) {
  const badge = item.badge != null && item.badge !== 0
    ? `<span class="nav-badge" data-node="nav.badge" aria-label="待處理 ${esc(item.badge)}">${esc(
        typeof item.badge === 'number' && item.badge > 99 ? '99+' : item.badge)}</span>` : '';
  const icon = item.icon
    ? `<span class="nav-icon" data-node="nav.icon" aria-hidden="true">${esc(item.icon)}</span>` : '';
  const inner = icon + `<span class="nav-label">${esc(item.label ?? '')}</span>` + badge;
  const cls = `nav-item${active ? ' is-active' : ''}${item.disabled ? ' is-disabled' : ''}`;
  if (variant === 'tabs')
    return `<button type="button" role="tab" class="${cls}" data-node="nav.item"`
      + ` data-item="${esc(item.id ?? '')}" data-event="select"`
      + ` aria-selected="${active}" tabindex="${active ? 0 : -1}"`
      + (item.disabled ? ' disabled aria-disabled="true"' : '') + `>${inner}</button>`;
  if (item.disabled)
    return `<span class="${cls}" data-node="nav.item" aria-disabled="true">${inner}</span>`;
  if (active && variant === 'breadcrumb')
    return `<span class="${cls}" data-node="nav.item" aria-current="page">${inner}</span>`;
  return `<a class="${cls}" data-node="nav.item" data-item="${esc(item.id ?? '')}"`
    + ` data-event="navigate" href="${esc(item.href ?? '#')}"`
    + (active ? ' aria-current="page"' : '') + `>${inner}</a>`;
}

export function renderNav(items = [], { variant = 'topbar', activeId = null,
  brand = '', actions = [], search = false, ariaLabel = '主要導覽' } = {}) {
  if (!NAV_NODE.variants.includes(variant))
    throw new Error(`nav variant「${variant}」不在白模型（${NAV_NODE.variants.join('/')}），先入庫註冊再用`);
  // 容量鎖死：超量截斷不擴寫（bottom 3–5 E2、其餘 E3 自家 gates）
  const capped = items.slice(0, CAPACITY[variant]);
  const activeIdx = variant === 'breadcrumb' ? capped.length - 1
    : capped.findIndex(it => activeId != null && it.id === activeId);
  let lastGroup = null;
  const list = capped.map((it, i) => {
    const el = renderItem(it, variant, i === activeIdx);
    // sidebar 分組標題（item.group，組數上限 E4 未量測）
    const head = variant === 'sidebar' && it.group && it.group !== lastGroup
      ? `<p class="nav-group">${esc(it.group)}</p>` : '';
    if (it.group) lastGroup = it.group;
    return head + (variant === 'breadcrumb' ? `<li>${el}</li>` : el);
  }).join('');
  const brandHtml = brand && ['topbar', 'sidebar', 'footer'].includes(variant)
    ? `<a class="nav-brand" data-node="nav.brand" href="#">${esc(brand)}</a>` : '';
  const searchHtml = search && ['topbar', 'sidebar'].includes(variant)
    ? `<label class="nav-search" data-node="nav.search"><span class="nav-search-label">搜尋</span>`
      + `<input type="search" data-event="search" placeholder="搜尋"></label>` : '';
  const actionHtml = actions.length && variant === 'topbar'
    ? actions.slice(0, 1).map(a =>
        `<a class="nav-action" data-node="nav.action" data-event="action"`
        + ` data-action="${esc(a.id ?? a)}" href="${esc(a.href ?? '#')}">${esc(a.label ?? a)}</a>`).join('')
    : '';
  const itemsHtml = variant === 'breadcrumb' ? `<ol class="nav-items">${list}</ol>`
    : variant === 'tabs' ? `<div class="nav-items" role="tablist" aria-label="${esc(ariaLabel)}">${list}</div>`
    : `<div class="nav-items">${list}</div>`;
  return `<nav class="nav-node is-${variant}" data-node="nav" data-variant="${variant}"`
    + ` aria-label="${esc(ariaLabel)}">${brandHtml}${itemsHtml}${searchHtml}${actionHtml}</nav>`;
}

export const NAV_CSS = `
.nav-node{background:var(--nav-bg,#fff);color:var(--nav-ink,#1d2420);
 border:1px solid var(--nav-border,#ddd);border-radius:var(--nav-radius,12px);
 padding:8px var(--nav-pad,16px);display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nav-brand{font-size:16px;font-weight:700;color:var(--nav-ink,#1d2420);
 text-decoration:none;min-height:44px;display:flex;align-items:center}
.nav-items{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.nav-item{position:relative;display:inline-flex;align-items:center;gap:6px;
 min-height:44px;min-width:44px;justify-content:center;padding:0 12px;
 border-radius:999px;border:0;background:transparent;cursor:pointer;
 font-size:13px;color:var(--nav-muted,#666);text-decoration:none;font-family:inherit}
.nav-item:hover{box-shadow:inset 0 0 0 999px rgba(0,0,0,.08)}
.nav-item:focus-visible{outline:2px solid var(--nav-accent,#2e5c3f);outline-offset:2px}
.nav-item.is-active{background:color-mix(in srgb,var(--nav-accent,#2e5c3f) 14%,var(--nav-bg,#fff));
 color:var(--nav-accent,#2e5c3f);font-weight:700}
.nav-item.is-disabled{opacity:.45;cursor:not-allowed}
.nav-icon{font-size:16px;line-height:1}
.nav-badge{min-width:20px;height:20px;border-radius:999px;padding:0 6px;
 background:var(--nav-accent,#2e5c3f);color:#fff;font-size:13px;font-weight:700;
 display:inline-grid;place-items:center}
.nav-action{min-height:44px;display:inline-flex;align-items:center;padding:0 16px;
 border-radius:999px;background:var(--nav-accent,#2e5c3f);color:#fff;
 font-size:13px;font-weight:700;text-decoration:none;margin-left:auto}
.nav-search{display:inline-flex;align-items:center;gap:8px;margin-left:auto}
.nav-search-label{font-size:13px;color:var(--nav-muted,#666)}
.nav-search input{width:160px;min-height:44px;font-size:16px;padding:0 12px;border-radius:999px;
 border:1px solid var(--nav-border,#ddd);background:transparent;color:var(--nav-ink,#1d2420)}
.nav-node.is-sidebar{flex-direction:column;align-items:stretch}
.nav-node.is-sidebar .nav-items{flex-direction:column;align-items:stretch}
.nav-node.is-sidebar .nav-item{justify-content:flex-start;border-radius:calc(var(--nav-radius,12px) - 4px)}
.nav-group{font-size:13px;font-weight:700;color:var(--nav-muted,#666);margin:8px 0 0}
.nav-node.is-sidebar .nav-search{margin-left:0}
.nav-node.is-sidebar .nav-search input{flex:1;min-width:0}
.nav-node.is-bottom-tabs{padding:4px 8px}
.nav-node.is-bottom-tabs .nav-items{flex:1;flex-wrap:nowrap}
.nav-node.is-bottom-tabs .nav-item{flex:1;flex-direction:column;gap:2px;min-height:56px;padding:4px 0}
.nav-node.is-bottom-tabs .nav-badge{position:absolute;top:2px;right:calc(50% - 22px)}
.nav-node.is-breadcrumb .nav-items{list-style:none;margin:0;padding:0}
.nav-node.is-breadcrumb li{display:inline-flex;align-items:center}
.nav-node.is-breadcrumb li+li::before{content:"›";color:var(--nav-muted,#666);font-size:13px}
.nav-node.is-breadcrumb .nav-item{min-width:0;padding:0 8px}
.nav-node.is-tabs .nav-item{border-radius:calc(var(--nav-radius,12px) - 4px)}
.nav-node.is-pagination{justify-content:center}
.nav-node.is-pagination .nav-item{min-width:44px;padding:0 8px}
@media (max-width:640px){.nav-node{padding:8px 12px;gap:8px}
 .nav-node.is-topbar .nav-search{display:none}}
`;
