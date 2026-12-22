// picker-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { PICKER_NODE, CAPACITY } from '../web/picker-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const PICKER_TOKEN_THEMES = {
  '冷石灰森林綠': { '--picker-bg': '#f4f5f1', '--picker-ink': '#1d2420', '--picker-muted': '#55615a',
    '--picker-accent': '#2e5c3f', '--picker-border': '#d8dbd2', '--picker-radius': '12px' },
  '湖青磚紅': { '--picker-bg': '#fffdf8', '--picker-ink': '#1e2a2b', '--picker-muted': '#5d6b6c',
    '--picker-accent': '#a75154', '--picker-border': '#e3ddd0', '--picker-radius': '12px' },
};
export const pickerTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

export function renderPicker(data = {}, { variant = 'option', state = 'default' } = {}) {
  if (!PICKER_NODE.variants.includes(variant))
    throw new Error(`picker variant「${variant}」不在白模型（${PICKER_NODE.variants.join('/')}），先入庫註冊再用`);
  if (!data.label) throw new Error('picker label 必填');
  const options = (data.options ?? []).slice(0, CAPACITY[variant]);
  if (!options.length) throw new Error('picker options 必填（至少 1 個）');
  const cells = options.map(o => {
    const selected = o.id != null && o.id === data.selectedId;
    return `<button type="button" class="picker-option${selected ? ' is-selected' : ''}"`
      + ` data-node="picker.option" data-event="select" data-item="${esc(o.id ?? '')}"`
      + ` aria-pressed="${selected}"${o.disabled ? ' disabled aria-disabled="true"' : ''}>`
      + `<span>${esc(o.label ?? '')}</span>`
      + (o.meta ? `<span class="picker-meta">${esc(o.meta)}</span>` : '') + '</button>';
  }).join('');
  return `<div class="picker-node is-${variant}" data-node="picker" data-variant="${variant}" data-state="${esc(state)}">`
    + `<p class="picker-label" data-node="picker.label">${esc(data.label)}</p>`
    + `<div class="picker-options" data-node="picker.options" role="group" aria-label="${esc(data.label)}">${cells}</div>`
    + (data.helper ? `<p class="picker-helper" data-node="picker.helper">${esc(data.helper)}</p>` : '')
    + '</div>';
}
export const PICKER_CSS = `
.picker-node{color:var(--picker-ink,#1d2420)}
.picker-label{font-size:20px;font-weight:700;margin:0 0 12px}
.picker-options{display:grid;grid-template-columns:1fr;gap:8px}
@media (min-width:641px){.picker-options{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}}
.picker-option{min-height:44px;display:flex;justify-content:space-between;align-items:center;gap:8px;
 padding:12px 16px;font-size:16px;background:var(--picker-bg,#f4f5f1);color:inherit;
 border:1px solid var(--picker-border,#d8dbd2);border-radius:var(--picker-radius,12px);cursor:pointer}
.picker-option.is-selected{background:var(--picker-accent,#2e5c3f);color:#fff;font-weight:700}
.picker-option:disabled{opacity:.45;cursor:not-allowed}
.picker-meta{font-size:13px;color:var(--picker-muted,#55615a)}
.picker-option.is-selected .picker-meta{color:#fff}
.picker-helper{font-size:13px;color:var(--picker-muted,#55615a);margin:8px 0 0}`;
