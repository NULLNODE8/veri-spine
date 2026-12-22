// toast-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { TOAST_VARIANT_DEFAULTS, TOAST_NODE } from '../web/toast-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const TOAST_TOKEN_THEMES = {
  '冷石灰森林綠': { '--toast-bg': '#1d2420', '--toast-on': '#f4f5f1', '--toast-muted': '#b9c2b4',
    '--toast-accent': '#8fc7a3', '--toast-border': '#2e5c3f', '--toast-radius': '12px',
    '--toast-success': '#2e7d4f', '--toast-error': '#b3261e', '--toast-warning': '#b7791f',
    '--toast-info': '#2f6165', '--toast-undo': '#55615a' },
  '湖青磚紅': { '--toast-bg': '#fffdf8', '--toast-on': '#1e2a2b', '--toast-muted': '#5d6b6c',
    '--toast-accent': '#a75154', '--toast-border': '#d8c9c0', '--toast-radius': '8px',
    '--toast-success': '#2e7d4f', '--toast-error': '#b3261e', '--toast-warning': '#b7791f',
    '--toast-info': '#2f6165', '--toast-undo': '#5d6b6c' },
};
export const toastTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* 堆疊容量檢查：同時 ≤3 張（E3），回違規陣列（空＝過） */
export function validateToastStack(items = []) {
  const out = [];
  if (items.length > 3) out.push(`toast 同時 ${items.length} 張 > 3（E3 自家上限），排隊或合併`);
  const ids = items.map(x => x.id).filter(Boolean);
  if (new Set(ids).size !== ids.length) out.push('toast id 重複（dismiss/action 無法定位）');
  return out;
}

/* ---------- 渲染：同一節點組 variant ---------- */
export function renderToast(data = {}, { variant = 'info', state = 'visible' } = {}) {
  if (!TOAST_NODE.variants.includes(variant))
    throw new Error(`toast variant「${variant}」不在白模型（${TOAST_NODE.variants.join('/')}），先入庫註冊再用`);
  if (!TOAST_NODE.states.includes(state))
    throw new Error(`toast state「${state}」不在白模型（${TOAST_NODE.states.join('/')}）`);
  if (!data.message) throw new Error('toast message 必填（無訊息不渲染空殼）');
  const def = TOAST_VARIANT_DEFAULTS[variant];
  const durationSec = data.durationSec ?? def.durationSec;
  if (variant === 'error' && durationSec > 0)
    throw new Error('toast error 不自動消失（E3 rule-notify-budget），durationSec 須為 0');
  if (durationSec < 0) throw new Error('toast durationSec 不可為負（0＝不自動消失，E2 Ant）');
  const icon = data.icon ?? def.icon;
  const actionLabel = data.actionLabel ?? (variant === 'undo' ? '復原' : '');
  const closable = data.closable !== false;
  const showProgress = data.progress !== false && durationSec > 0;
  const iconHtml = icon
    ? `<span class="toast-icon" data-node="toast.icon" aria-hidden="true">${esc(icon)}</span>` : '';
  const titleHtml = data.title
    ? `<span class="toast-title">${esc(data.title)}</span>` : '';
  const messageHtml = `<span class="toast-message" data-node="toast.message">`
    + `<span class="toast-sr">${esc(def.srLabel)}：</span>${titleHtml}${esc(data.message)}</span>`;
  const actionHtml = actionLabel
    ? `<button type="button" class="toast-action" data-node="toast.action"`
      + ` data-event="action" data-action="${esc(data.actionId ?? data.id ?? '')}">${esc(actionLabel)}</button>` : '';
  const closeHtml = closable
    ? `<button type="button" class="toast-close" data-node="toast.close"`
      + ` data-event="dismiss" data-action="${esc(data.id ?? '')}" aria-label="關閉提示">×</button>` : '';
  const progressHtml = showProgress
    ? `<span class="toast-progress" data-node="toast.progress" aria-hidden="true"`
      + ` style="animation-duration:${durationSec}s"></span>` : '';
  return `<div class="toast-node is-${variant} is-${state}" data-node="toast"`
    + ` data-variant="${variant}" data-state="${state}" data-duration-sec="${durationSec}"`
    + ` role="${def.role}" aria-live="${def.role === 'alert' ? 'assertive' : 'polite'}" aria-atomic="true">`
    + iconHtml + messageHtml + actionHtml + closeHtml + progressHtml + '</div>';
}

/* 堆疊容器：同時 ≤3 張截斷（同既有骨架 slice 行為），定位由宿主決定 */
export function renderToastStack(items = []) {
  const shown = items.slice(0, 3).map(it => {
    const { variant = 'info', state = 'visible', ...data } = it;
    return renderToast(data, { variant, state });
  }).join('');
  return `<div class="toast-stack-node" data-node="toast.stack" data-count="${Math.min(items.length, 3)}">${shown}</div>`;
}

export const TOAST_CSS = `
.toast-stack-node{display:flex;flex-direction:column;gap:8px;width:min(370px,100%)}
.toast-node{position:relative;display:flex;align-items:center;gap:10px;overflow:hidden;
 width:min(370px,100%);box-sizing:border-box;padding:12px 16px;
 background:var(--toast-bg,#1d2420);color:var(--toast-on,#f4f5f1);
 border:1px solid var(--toast-border,#2e5c3f);border-radius:var(--toast-radius,12px);
 font-size:16px;line-height:1.5;font-family:inherit}
.toast-node.is-enter{animation:toast-enter 220ms cubic-bezier(.22,1,.36,1) 1}
.toast-node.is-exit{animation:toast-exit 160ms ease-in 1 forwards}
@keyframes toast-enter{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes toast-exit{from{opacity:1;transform:none}to{opacity:0;transform:translateY(10px)}}
.toast-icon{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;
 color:#fff;font-size:13px;font-weight:700;background:var(--toast-info,#2f6165)}
.toast-node.is-success .toast-icon{background:var(--toast-success,#2e7d4f)}
.toast-node.is-error .toast-icon{background:var(--toast-error,#b3261e)}
.toast-node.is-warning .toast-icon{background:var(--toast-warning,#b7791f)}
.toast-node.is-undo .toast-icon{background:var(--toast-undo,#55615a)}
.toast-message{flex:1;min-width:0}
.toast-title{display:block;font-weight:700}
.toast-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.toast-action{flex:none;min-height:44px;padding:0 8px;border:0;background:none;cursor:pointer;
 color:var(--toast-accent,#8fc7a3);font-size:16px;font-weight:700;font-family:inherit;
 text-decoration:underline;text-underline-offset:3px}
.toast-close{flex:none;width:44px;height:44px;border:0;background:none;cursor:pointer;
 color:var(--toast-muted,#b9c2b4);font-size:20px;line-height:1;font-family:inherit}
.toast-action:focus-visible,.toast-close:focus-visible{outline:2px solid var(--toast-accent,#8fc7a3);outline-offset:-2px}
.toast-progress{position:absolute;left:0;right:0;bottom:0;height:3px;transform-origin:0 50%;
 background:var(--toast-accent,#8fc7a3);animation:toast-countdown linear 1 forwards}
.toast-node.is-success .toast-progress{background:var(--toast-success,#2e7d4f)}
.toast-node.is-warning .toast-progress{background:var(--toast-warning,#b7791f)}
.toast-node.is-info .toast-progress{background:var(--toast-info,#2f6165)}
.toast-node:hover .toast-progress,.toast-node:focus-within .toast-progress{animation-play-state:paused}
@keyframes toast-countdown{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.toast-node.is-enter,.toast-node.is-exit{animation:none}
 .toast-progress{animation:none;transform:scaleX(1)}}
`;
