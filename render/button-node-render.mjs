// button-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { BUTTON_NODE } from '../web/button-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const BUTTON_TOKEN_THEMES = {
  '冷石灰森林綠': { '--btn-bg': '#2e5c3f', '--btn-on': '#ffffff', '--btn-ink': '#1d2420',
    '--btn-accent': '#2e5c3f', '--btn-border': '#b9c2b4', '--btn-danger': '#b3261e',
    '--btn-radius': '999px' },
  '湖青磚紅': { '--btn-bg': '#a75154', '--btn-on': '#ffffff', '--btn-ink': '#1e2a2b',
    '--btn-accent': '#a75154', '--btn-border': '#d8c9c0', '--btn-danger': '#b3261e',
    '--btn-radius': '8px' },
};
export const buttonTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* 一區 primary ≤1（E2 Ant）：同組按鈕清單檢查，回違規陣列（空＝過） */
export function validateButtonGroup(buttons = []) {
  const n = buttons.filter(b => (b.variant ?? 'primary') === 'primary').length;
  return n > 1 ? [`primary ${n} 顆 > 1（一區至多一顆主要按鈕，E2 Ant）`] : [];
}

/* ---------- 渲染：同一節點組 variant ---------- */
export function renderButton(data = {}, { variant = 'primary', state = 'default',
  selected = false, block = false } = {}) {
  if (!BUTTON_NODE.variants.includes(variant))
    throw new Error(`button variant「${variant}」不在白模型（${BUTTON_NODE.variants.join('/')}），先入庫註冊再用`);
  const iconOnly = variant === 'icon-only';
  const label = String(data.label ?? '').slice(0, 12); // label ≤12 字（E4）
  if (iconOnly && !data.ariaLabel)
    throw new Error('button icon-only 須 ariaLabel（E2 APG：純圖示按鈕須 accessible name）');
  if (!iconOnly && !label && !data.ariaLabel)
    throw new Error('button label 必填（icon-only/fab 無 label 時改 ariaLabel）');
  const disabled = state === 'disabled', loading = state === 'loading';
  const leading = loading
    ? '<span class="btn-leading btn-spinner" data-node="button.leading" aria-hidden="true"></span>'
    : data.icon
      ? `<span class="btn-leading" data-node="button.leading" aria-hidden="true">${esc(data.icon)}</span>` : '';
  const labelHtml = !iconOnly && label
    ? `<span class="btn-label" data-node="button.label">${esc(label)}</span>` : '';
  const trailing = !iconOnly && data.trailingIcon
    ? `<span class="btn-trailing" data-node="button.trailing" aria-hidden="true">${esc(data.trailingIcon)}</span>` : '';
  const badge = data.badge != null && data.badge !== ''
    ? `<span class="btn-badge" data-node="button.badge">${esc(
        typeof data.badge === 'number' && data.badge > 99 ? '99+' : data.badge)}</span>` : '';
  const cls = `btn-node is-${variant}${selected ? ' is-selected' : ''}`
    + `${disabled ? ' is-disabled' : ''}${loading ? ' is-loading' : ''}${block ? ' is-block' : ''}`;
  const attrs = `class="${cls}" data-node="button" data-variant="${variant}"`
    + ` data-event="activate" data-action="${esc(data.id ?? '')}"`
    + (data.ariaLabel ? ` aria-label="${esc(data.ariaLabel)}"` : '')
    + (selected ? ' aria-pressed="true"' : '')
    + (loading ? ' aria-busy="true"' : '');
  const inner = leading + labelHtml + trailing + badge;
  // href 走原生 <a> 連結語意（E2 Ant link）；其餘原生 <button>（E2 APG）
  if (data.href && !disabled && !loading)
    return `<a ${attrs} href="${esc(data.href)}">${inner}</a>`;
  return `<button type="button" ${attrs}${disabled || loading ? ' disabled' : ''}`
    + `${disabled ? ' aria-disabled="true"' : ''}>${inner}</button>`;
}

export const BUTTON_CSS = `
.btn-node{display:inline-flex;align-items:center;justify-content:center;gap:8px;
 min-height:44px;padding:0 16px;border:1px solid transparent;
 border-radius:var(--btn-radius,999px);font-size:16px;font-weight:600;
 font-family:inherit;cursor:pointer;text-decoration:none;box-sizing:border-box;
 transition:box-shadow 160ms ease,transform 160ms ease,background-color 160ms ease}
.btn-node.is-primary{background:var(--btn-bg,#2e5c3f);color:var(--btn-on,#fff)}
.btn-node.is-secondary{background:transparent;color:var(--btn-accent,#2e5c3f);
 border-color:var(--btn-border,#b9c2b4)}
.btn-node.is-ghost{background:transparent;color:var(--btn-accent,#2e5c3f)}
.btn-node.is-danger{background:var(--btn-danger,#b3261e);color:#fff}
.btn-node.is-icon-only{width:44px;height:44px;padding:0;background:transparent;
 color:var(--btn-accent,#2e5c3f);border-color:var(--btn-border,#b9c2b4);position:relative}
.btn-node.is-fab{min-width:56px;min-height:56px;padding:0 20px;
 background:var(--btn-bg,#2e5c3f);color:var(--btn-on,#fff);
 box-shadow:0 4px 12px rgba(0,0,0,.25)}
.btn-node.is-block{display:flex;width:100%}
.btn-node:hover{box-shadow:inset 0 0 0 999px rgba(0,0,0,.08)}
.btn-node:active{box-shadow:inset 0 0 0 999px rgba(0,0,0,.10);transform:scale(.98)}
.btn-node:focus-visible{outline:2px solid var(--btn-accent,#2e5c3f);outline-offset:2px}
.btn-node.is-selected{box-shadow:inset 0 0 0 2px currentColor,
 inset 0 0 0 999px rgba(0,0,0,.10)}
.btn-node.is-disabled,.btn-node:disabled{cursor:not-allowed;transform:none;
 background:color-mix(in srgb,var(--btn-ink,#1d2420) 12%,transparent);
 color:color-mix(in srgb,var(--btn-ink,#1d2420) 38%,transparent);border-color:transparent}
.btn-node.is-loading{background:var(--btn-bg,#2e5c3f);color:var(--btn-on,#fff);cursor:wait}
.btn-leading,.btn-trailing{font-size:20px;line-height:1;flex:none}
.btn-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.btn-badge{min-width:20px;height:20px;padding:0 6px;border-radius:999px;
 background:var(--btn-danger,#b3261e);color:#fff;font-size:13px;font-weight:700;
 display:inline-grid;place-items:center}
.btn-node.is-icon-only .btn-badge{position:absolute;top:-4px;right:-4px}
.btn-spinner{width:16px;height:16px;border-radius:50%;
 border:2px solid currentColor;border-top-color:transparent;
 animation:btn-spin 800ms linear infinite}
@keyframes btn-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.btn-node{transition:none}
 .btn-spinner{animation:none}}
`;
