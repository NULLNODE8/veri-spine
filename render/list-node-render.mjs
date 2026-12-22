// list-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { renderCard } from './card-node-render.mjs';
import { LIST_NODE } from '../web/list-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const LIST_TOKEN_THEMES = {
  '冷石灰森林綠': { '--list-bg': '#f4f5f1', '--list-ink': '#1d2420',
    '--list-muted': '#55615a', '--list-accent': '#2e5c3f', '--list-radius': '12px',
    '--list-pad': '16px', '--list-border': '#d8dbd2', '--list-row-gap': '8px' },
  '湖青磚紅': { '--list-bg': '#fffdf8', '--list-ink': '#1e2a2b',
    '--list-muted': '#5d6b6c', '--list-accent': '#a75154', '--list-radius': '12px',
    '--list-pad': '16px', '--list-border': '#e3ddd0', '--list-row-gap': '8px' },
};
export const listTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* ---------- 渲染：同一節點組 variant ---------- */
const STATUS_LABEL = { pending: '待付款', paid: '已付款', shipped: '已出貨',
  done: '完成', current: '進行中', soldout: '售完' };

function renderRow(item, variant, selected) {
  if (variant === 'product')
    return `<li class="list-row is-card" data-node="list.item" data-item="${esc(item.id ?? '')}">`
      + renderCard(item, { variant: 'list', selected }) + '</li>';
  const leading = item.image
    ? `<span class="list-leading" data-node="list.leading"><img src="${esc(item.image)}" alt="${esc(item.imageAlt ?? item.title ?? '')}"></span>`
    : `<span class="list-leading is-avatar" data-node="list.leading" aria-hidden="true">${esc(String(item.title ?? '列').slice(0, 1))}</span>`;
  const unread = variant === 'message' && item.unread;
  const content = `<span class="list-content" data-node="list.content">`
    + (item.meta ? `<span class="list-meta" data-node="typography.meta">${esc(item.meta)}</span>` : '')
    + `<span class="list-title" data-node="typography.title">${esc(item.title ?? '')}</span>`
    + (item.body ? `<span class="list-body" data-node="typography.caption">${esc(item.body)}</span>` : '') + '</span>';
  const trailBits = [];
  if (item.price != null) trailBits.push(`<span class="list-price" data-node="typography.title">NT$${Number(item.price).toLocaleString('zh-TW')}</span>`);
  if (item.status) trailBits.push(`<span class="list-badge">${esc(STATUS_LABEL[item.status] ?? item.status)}</span>`);
  if (item.time) trailBits.push(`<span class="list-time">${esc(item.time)}</span>`);
  if (unread) trailBits.push(`<span class="list-unread" aria-label="未讀 ${esc(item.unread)} 則">${esc(item.unread)}</span>`);
  const actions = (item.actions ?? []).slice(0, 1);
  for (const a of actions)
    trailBits.push(`<button type="button" class="list-action" data-event="action" data-action="${esc(a.id ?? a)}">${esc(a.label ?? a)}</button>`);
  // trailing ≤2 件（E4 待裁，超量截斷不擴寫）；未讀徽章優先保留
  const trailing = `<span class="list-trailing" data-node="list.trailing">${trailBits.slice(0, 2).join('')}</span>`;
  return `<li class="list-row${selected ? ' is-selected' : ''}${unread ? ' is-unread' : ''}"`
    + ` data-node="list.item" data-item="${esc(item.id ?? '')}" data-event="open"`
    + (selected ? ' aria-selected="true"' : '') + '>'
    + leading + content + trailing + '</li>';
}

export function renderList(items = [], { variant = 'generic', title = '', state = 'default',
  selectedId = null, emptyText = '目前沒有項目' } = {}) {
  if (!LIST_NODE.variants.includes(variant))
    throw new Error(`list variant「${variant}」不在白模型（${LIST_NODE.variants.join('/')}），先入庫註冊再用`);
  const header = title
    ? `<div class="list-header" data-node="list.header"><h3 data-node="typography.heading">${esc(title)}</h3>`
      + `<span class="list-count">${items.length} 項</span></div>` : '';
  let body;
  if (state === 'loading')
    body = `<div class="list-state" data-node="list.state" aria-busy="true">`
      + '<span class="list-skel"></span>'.repeat(3) + '<p>載入中…</p></div>';
  else if (state === 'error')
    body = `<div class="list-state" data-node="list.state"><p>讀取失敗</p>`
      + '<button type="button" class="list-action" data-event="retry">重新載入</button></div>';
  else if (!items.length)
    body = `<div class="list-state" data-node="list.state"><p>${esc(emptyText)}</p></div>`;
  else {
    // 分組：item.group 存在才開 group 槽，組序照首次出現，組數 ≤12（E4）
    const groups = new Map();
    for (const it of items) {
      const g = it.group ?? '';
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(it);
    }
    body = [...groups.entries()].slice(0, 12).map(([g, rows]) =>
      (g ? `<p class="list-group" data-node="list.group">${esc(g)}</p>` : '')
      + `<ul class="list-items">${rows.map(it =>
          renderRow(it, variant, selectedId != null && it.id === selectedId)).join('')}</ul>`
    ).join('');
  }
  return `<section class="list-node is-${variant}" data-node="list" data-variant="${variant}">`
    + header + body + '</section>';
}

export const LIST_CSS = `
.list-node{background:var(--list-bg,#fff);color:var(--list-ink,#1d2420);
 border:1px solid var(--list-border,#ddd);border-radius:var(--list-radius,12px);
 padding:var(--list-pad,16px);display:flex;flex-direction:column;gap:8px}
.list-header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.list-header h3{font-size:var(--type-heading-size,16px);font-family:var(--type-font-title,inherit);margin:0}
.list-count{font-size:13px;color:var(--list-muted,#666)}
.list-group{font-size:13px;font-weight:700;color:var(--list-muted,#666);margin:8px 0 0}
.list-items{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:var(--list-row-gap,8px)}
.list-row{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px;
 border-radius:calc(var(--list-radius,12px) - 4px);cursor:pointer}
.list-row:hover{box-shadow:inset 0 0 0 999px rgba(0,0,0,.08)}
.list-row.is-selected{background:color-mix(in srgb,var(--list-accent,#2e5c3f) 12%,var(--list-bg,#fff))}
.list-row.is-card{padding:0;cursor:default}
.list-row.is-card .card-node{flex:1}
.list-leading{width:44px;height:44px;flex:none;border-radius:50%;overflow:hidden;
 display:grid;place-items:center;background:color-mix(in srgb,var(--list-accent,#2e5c3f) 14%,transparent);
 color:var(--list-accent,#2e5c3f);font-weight:700;font-size:16px}
.list-leading img{width:100%;height:100%;object-fit:cover}
.list-content{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.list-meta{font-size:var(--type-meta-size,13px);color:var(--type-muted,var(--list-muted,#666))}
.list-title{font-size:var(--type-title-size,16px);font-family:var(--type-font-title,inherit);font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.list-row.is-unread .list-title{font-weight:700}
.list-body{font-size:var(--type-caption-size,13px);color:var(--type-muted,var(--list-muted,#666));display:-webkit-box;
 -webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.list-trailing{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none}
.list-price{font-size:var(--type-numeric-size,16px);font-weight:700;font-variant-numeric:tabular-nums}
.list-badge{font-size:13px;border:1px solid var(--list-accent,#2e5c3f);
 color:var(--list-accent,#2e5c3f);border-radius:999px;padding:2px 8px}
.list-time{font-size:13px;color:var(--list-muted,#666)}
.list-unread{min-width:20px;height:20px;border-radius:999px;padding:0 6px;
 background:var(--list-accent,#2e5c3f);color:#fff;font-size:13px;
 display:grid;place-items:center;font-weight:700}
.list-action{min-height:44px;padding:0 16px;border-radius:8px;cursor:pointer;
 border:1px solid var(--list-accent,#2e5c3f);color:var(--list-accent,#2e5c3f);background:transparent}
.list-state{display:flex;flex-direction:column;align-items:center;gap:8px;
 padding:24px 0;color:var(--list-muted,#666);font-size:13px}
.list-skel{display:block;width:100%;height:56px;border-radius:8px;
 background:color-mix(in srgb,var(--list-ink,#000) 6%,transparent)}
@media (max-width:640px){.list-node{padding:12px}}
`;
