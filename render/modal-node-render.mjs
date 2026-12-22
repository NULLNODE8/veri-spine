// modal-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { MODAL_NODE } from '../web/modal-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const MODAL_TOKEN_THEMES = {
  '冷石灰森林綠': { '--modal-bg': '#f4f5f1', '--modal-ink': '#1d2420',
    '--modal-muted': '#55615a', '--modal-accent': '#2e5c3f', '--modal-danger': '#b3261e',
    '--modal-line': '#d8dce1' },
  '湖青磚紅': { '--modal-bg': '#fffdf8', '--modal-ink': '#1e2a2b',
    '--modal-muted': '#5d6b6c', '--modal-accent': '#a75154', '--modal-danger': '#b3261e',
    '--modal-line': '#e3dcd2' },
};
export const modalTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

export const MODAL_SIZES = { sm: 300, md: 500, lg: 800 };

/* ---------- 渲染：同一節點組 variant ---------- */
export function renderModal(data = {}, { variant = 'standard', size = 'md',
  state = 'open' } = {}) {
  if (!MODAL_NODE.variants.includes(variant))
    throw new Error(`modal variant「${variant}」不在白模型（${MODAL_NODE.variants.join('/')}），先入庫註冊再用`);
  const w = MODAL_SIZES[size];
  if (!w) throw new Error(`modal size「${size}」不在三檔（sm/md/lg）`);
  const title = String(data.title ?? '').trim();
  if (!title) throw new Error('modal title 必填（aria-labelledby 指 title）');
  const actions = (Array.isArray(data.actions) ? data.actions : []).slice(0, 3); // ≤3（E4）
  if (actions.filter(a => (a.variant ?? 'primary') === 'primary').length > 1)
    throw new Error('modal footer primary ≤1（一區至多一顆主要按鈕）');
  const id = esc(data.id ?? 'modal');
  const open = state === 'open';
  const footer = actions.length
    ? `<div class="modal-footer" data-node="modal.footer">${actions.map(a =>
        `<button type="button" class="modal-action is-${esc(a.variant ?? 'primary')}"`
        + ` data-node="button" data-event="action" data-action="${esc(a.id ?? '')}">${esc(a.label ?? '')}</button>`
      ).join('')}</div>` : '';
  return `<div class="modal-node is-${variant}" data-node="modal" data-variant="${variant}"`
    + `${open ? '' : ' hidden'}>`
    + `<div class="modal-backdrop" data-node="modal.backdrop" data-event="close"></div>`
    + `<div class="modal-dialog" data-node="modal.dialog" role="dialog" aria-modal="true"`
    + ` aria-labelledby="${id}-title" style="max-width:${w}px">`
    + `<div class="modal-content">`
    + `<div class="modal-header" data-node="modal.header">`
    + `<h2 class="modal-title" id="${id}-title">${esc(title)}</h2>`
    + `<button type="button" class="modal-close" data-node="button" data-event="close"`
    + ` aria-label="${esc(data.closeLabel ?? '關閉')}">✕</button></div>`
    + `<div class="modal-body" data-node="modal.body">${esc(data.body ?? '')}</div>`
    + footer
    + '</div></div></div>';
}

export const MODAL_CSS = `
.modal-node{position:fixed;inset:0;z-index:1050;display:grid;place-items:start center;
 font-family:inherit;color:var(--modal-ink,#1d2420);box-sizing:border-box}
.modal-node[hidden]{display:none}
.modal-backdrop{position:absolute;inset:0;background:#000;opacity:.3;z-index:1040}
.modal-dialog{position:relative;z-index:1050;width:calc(100% - 16px);margin:28px auto;
 pointer-events:none;animation:modal-in 240ms ease-out}
.modal-node.is-centered{align-items:center}
.modal-node.is-centered .modal-dialog{margin:auto}
.modal-node.is-fluid{align-items:stretch}
.modal-node.is-fluid .modal-dialog{width:100%;max-width:none!important;margin:0}
.modal-content{pointer-events:auto;display:flex;flex-direction:column;
 background:var(--modal-bg,#f4f5f1);border-radius:6px;
 box-shadow:0 8px 16px rgba(0,0,0,.5);overflow:hidden}
.modal-node.is-fluid .modal-content{border-radius:0;height:100%}
.modal-node.is-danger .modal-content{background:var(--modal-danger,#b3261e);color:#fff}
.modal-header{display:flex;align-items:flex-start;justify-content:space-between;
 padding:20px;border-bottom:1px solid var(--modal-line,#d8dce1)}
.modal-node.is-danger .modal-header{border-color:rgba(255,255,255,.075)}
.modal-title{margin:0;font-size:20px;line-height:1.4}
.modal-close{min-width:44px;min-height:44px;margin:-12px -12px -12px auto;
 border:0;background:transparent;color:inherit;font-size:20px;cursor:pointer}
.modal-body{flex:1 1 auto;padding:24px;font-size:16px;line-height:1.6;overflow-y:auto}
.modal-footer{display:flex;align-items:center;justify-content:flex-end;gap:8px;
 padding:24px;border-top:1px solid var(--modal-line,#d8dce1)}
.modal-node.is-danger .modal-footer{border-color:rgba(255,255,255,.075)}
.modal-action{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid transparent;
 font-size:16px;font-weight:600;font-family:inherit;cursor:pointer}
.modal-action.is-primary{background:var(--modal-accent,#2e5c3f);color:#fff}
.modal-action.is-secondary{background:transparent;color:inherit;
 border-color:var(--modal-line,#d8dce1)}
.modal-action.is-danger{background:var(--modal-danger,#b3261e);color:#fff}
@keyframes modal-in{from{transform:translateY(-25%);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.modal-dialog{animation:none}}
`;
