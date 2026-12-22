// card-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { CARD_NODE } from '../web/card-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 圓角 12px±2（E2 M3/Polaris）、內距 16/24（E2）、state layer
// hover 8%/focus 10%/pressed 10%/disabled 38%（E2 M3）。
export const CARD_TOKEN_THEMES = {
  '冷石灰森林綠': { '--card-bg': '#f4f5f1', '--card-ink': '#1d2420',
    '--card-muted': '#55615a', '--card-accent': '#2e5c3f', '--card-radius': '12px',
    '--card-pad': '16px', '--card-border': '#d8dbd2' },
  '湖青磚紅': { '--card-bg': '#fffdf8', '--card-ink': '#1e2a2b',
    '--card-muted': '#5d6b6c', '--card-accent': '#a75154', '--card-radius': '12px',
    '--card-pad': '24px', '--card-border': '#e3ddd0' },
};
export const cardTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* ---------- 渲染：同一節點組 variant ---------- */
const badgeOf = item =>
  item.status === 'soldout' || item.stock === 0 ? '售完'
  : item.stock != null && item.stock > 0 && item.stock <= 5 ? `剩 ${item.stock}`
  : item.compareAt > item.price ? '折扣' : (item.badge ?? '');

export function renderCard(item = {}, { variant = 'product', selected = false } = {}) {
  if (!CARD_NODE.variants.includes(variant))
    throw new Error(`card variant「${variant}」不在白模型（${CARD_NODE.variants.join('/')}），先入庫註冊再用`);
  const soldout = item.status === 'soldout' || item.stock === 0;
  const badge = badgeOf(item);
  const media = variant === 'stat' || variant === 'form' || variant === 'summary' ? ''
    : `<div class="card-media" data-node="card.media">${item.image
        ? `<img src="${esc(item.image)}" alt="${esc(item.imageAlt ?? item.title ?? '')}">`
        : `<span class="card-ph" aria-hidden="true">${esc(String(item.title ?? '卡').slice(0, 1))}</span>`}</div>`;
  const header = `<div class="card-header" data-node="card.header">`
    + (item.meta ? `<p class="card-meta" data-node="typography.meta">${esc(item.meta)}</p>` : '')
    + `<h3 class="card-title" data-node="typography.title">${esc(item.title ?? '')}</h3>`
    + (item.subhead ? `<p class="card-sub" data-node="typography.caption">${esc(item.subhead)}</p>` : '') + '</div>';
  // form：fields 欄位（>4 禁用 E4，超量截斷不擴寫）；summary：rows 明細
  const fields = variant === 'form' && item.fields?.length
    ? item.fields.slice(0, 4).map(f =>
        `<label class="card-field"><span>${esc(f.label ?? f)}</span>`
        + `<input type="${esc(f.type ?? 'text')}" value="${esc(f.value ?? '')}"`
        + ` placeholder="${esc(f.placeholder ?? '')}"></label>`).join('') : '';
  const rows = variant === 'summary' && item.rows?.length
    ? `<dl class="card-rows">${item.rows.map(rw =>
        `<div><dt>${esc(rw.label ?? rw[0])}</dt><dd>${esc(rw.value ?? rw[1])}</dd></div>`).join('')}</dl>` : '';
  const content = `<div class="card-content" data-node="card.content">`
    + (item.value != null ? `<p class="card-value">${esc(item.value)}</p>` : '')
    + (item.body ? `<p class="card-body" data-node="typography.caption">${esc(item.body)}</p>` : '')
    + fields + rows
    + (item.tags?.length ? `<p class="card-tags">${item.tags.slice(0, 5)
        .map(t => `<span>${esc(t)}</span>`).join('')}</p>` : '') + '</div>';
  const price = item.price != null
    ? `<p class="card-price" data-node="typography.title">NT$${Number(item.price).toLocaleString('zh-TW')}`
      + (item.compareAt > item.price
        ? ` <s>NT$${Number(item.compareAt).toLocaleString('zh-TW')}</s>` : '') + '</p>' : '';
  const actions = (item.actions ?? []).slice(0, 3); // actions ≤3（E4 待裁，超量截斷不擴寫）
  const footerInner = `${price}`
    + (variant === 'product' && !soldout
      ? `<span class="card-stepper"><button type="button" data-event="qty-change" data-delta="-1" aria-label="減少 ${esc(item.title)}">−</button><output>0</output><button type="button" data-event="qty-change" data-delta="1" aria-label="增加 ${esc(item.title)}">＋</button></span>` : '')
    + actions.map(a => `<button type="button" class="card-action" data-event="action" data-action="${esc(a.id ?? a)}">${esc(a.label ?? a)}</button>`).join('');
  // media variant footer 關：無價格無動作不輸出空 footer 槽
  const footer = variant === 'media' && !footerInner ? ''
    : `<div class="card-footer" data-node="card.footer">${footerInner}</div>`;
  const overlay = badge
    ? `<span class="card-overlay" data-node="card.overlay">${esc(badge)}</span>` : '';
  // selected 雙編碼（E2）：底色＋勾選框，不用左線（E1 排除）
  const check = selected
    ? '<span class="card-check" aria-hidden="true">✓</span>' : '';
  return `<article class="card-node is-${variant}${soldout ? ' is-soldout' : ''}${selected ? ' is-selected' : ''}"`
    + ` data-node="card" data-variant="${variant}" data-item="${esc(item.id ?? '')}"`
    + (selected ? ' aria-selected="true"' : '') + '>'
    + overlay + check + media + header + content + footer + '</article>';
}

export const CARD_CSS = `
.card-node{position:relative;background:var(--card-bg,#fff);color:var(--card-ink,#1d2420);
 border:1px solid var(--card-border,#ddd);border-radius:var(--card-radius,12px);
 padding:var(--card-pad,16px);display:flex;flex-direction:column;gap:8px}
.card-node:hover{box-shadow:inset 0 0 0 999px rgba(0,0,0,.08)}
.card-node:focus-within{outline:2px solid var(--card-accent,#2e5c3f);outline-offset:2px}
.card-node.is-selected{background:color-mix(in srgb,var(--card-accent,#2e5c3f) 12%,var(--card-bg,#fff))}
.card-check{position:absolute;top:8px;right:8px;width:24px;height:24px;border-radius:50%;
 background:var(--card-accent,#2e5c3f);color:#fff;display:grid;place-items:center;font-size:13px}
.card-overlay{position:absolute;top:8px;left:8px;background:var(--card-accent,#2e5c3f);
 color:#fff;font-size:13px;padding:2px 8px;border-radius:6px}
.card-media{aspect-ratio:4/5;background:color-mix(in srgb,var(--card-ink,#000) 6%,transparent);
 border-radius:calc(var(--card-radius,12px) - 4px);display:grid;place-items:center;overflow:hidden}
.card-media img{width:100%;height:100%;object-fit:cover}
.card-ph{font-size:20px;opacity:.14;font-weight:700;transform:scale(3)}
.card-meta{font-size:var(--type-meta-size,13px);color:var(--type-muted,var(--card-muted,#666));margin:0}
.card-title{font-size:var(--type-title-size,16px);font-family:var(--type-font-title,inherit);margin:0;line-height:var(--type-title-lh,1.4);display:-webkit-box;
 -webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card-sub,.card-body{font-size:var(--type-caption-size,13px);color:var(--type-muted,var(--card-muted,#666));margin:0;line-height:1.6}
.card-value{font-size:20px;font-weight:700;margin:0}
.card-tags{display:flex;gap:6px;flex-wrap:wrap;margin:0}
.card-tags span{font-size:13px;border:1px solid var(--card-border,#ddd);
 border-radius:999px;padding:2px 8px}
.card-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto}
.card-price{font-size:var(--type-numeric-size,16px);font-weight:700;margin:0;font-variant-numeric:tabular-nums}
.card-price s{color:var(--card-muted,#666);font-weight:400;font-size:13px}
.card-stepper{display:inline-flex;align-items:center;gap:4px}
.card-stepper button{width:44px;height:44px;border-radius:50%;font-size:16px;
 border:1px solid var(--card-border,#ddd);background:var(--card-bg,#fff);cursor:pointer}
.card-stepper output{font-size:20px;min-width:20px;text-align:center}
.card-action{min-height:44px;padding:0 16px;border-radius:8px;cursor:pointer;
 border:1px solid var(--card-accent,#2e5c3f);color:var(--card-accent,#2e5c3f);background:transparent}
.card-node.is-list{flex-direction:row;align-items:center}
.card-node.is-list .card-media{aspect-ratio:1/1;width:72px;flex:none}
.card-node.is-list .card-header,.card-node.is-list .card-content{flex:1;min-width:0}
.card-node.is-list .card-footer{flex-direction:column;align-items:flex-end;margin-top:0}
.card-node.is-person .card-media{aspect-ratio:1/1;border-radius:50%;width:72px}
.card-node.is-media .card-media{aspect-ratio:4/3}
.card-node.is-form{max-width:420px}
.card-field{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--card-muted,#666)}
.card-field input{min-height:44px;font-size:16px;padding:0 12px;border-radius:8px;
 border:1px solid var(--card-border,#ddd);background:var(--card-bg,#fff);color:var(--card-ink,#1d2420)}
.card-rows{margin:0;display:flex;flex-direction:column;gap:6px}
.card-rows div{display:flex;justify-content:space-between;gap:8px;font-size:13px}
.card-rows dt{color:var(--card-muted,#666)}
.card-rows dd{margin:0;font-weight:700}
.card-node.is-soldout{opacity:.62}
@media (max-width:640px){.card-grid{grid-template-columns:1fr}}
`;
