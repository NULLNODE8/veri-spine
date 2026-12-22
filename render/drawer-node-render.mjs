// drawer-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { DRAWER_NODE } from '../web/drawer-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const DRAWER_TOKEN_THEMES = {
  '冷石灰森林綠': { '--drawer-bg': '#f4f5f1', '--drawer-ink': '#1d2420', '--drawer-muted': '#55615a',
    '--drawer-accent': '#2e5c3f', '--drawer-border': '#d8dbd2', '--drawer-radius': '12px' },
  '湖青磚紅': { '--drawer-bg': '#fffdf8', '--drawer-ink': '#1e2a2b', '--drawer-muted': '#5d6b6c',
    '--drawer-accent': '#a75154', '--drawer-border': '#e3ddd0', '--drawer-radius': '12px' },
};
export const drawerTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

export function renderDrawer(data = {}, { variant = 'standard', state = 'closed' } = {}) {
  if (!DRAWER_NODE.variants.includes(variant))
    throw new Error(`drawer variant「${variant}」不在白模型（${DRAWER_NODE.variants.join('/')}），先入庫註冊再用`);
  if (!data.title) throw new Error('drawer title 必填');
  const actions = (data.actions ?? []).slice(0, 2);
  const open = state === 'open';
  return `<div class="drawer-node is-${variant}" data-node="drawer" data-variant="${variant}" data-state="${esc(state)}"${open ? '' : ' hidden'}>`
    + '<span class="drawer-backdrop" data-node="drawer.backdrop" data-event="close"></span>'
    + `<section class="drawer-panel" data-node="drawer.panel" role="dialog" aria-label="${esc(data.title)}">`
    + `<header class="drawer-header" data-node="drawer.header"><h2>${esc(data.title)}</h2>`
    + '<button type="button" class="drawer-close" data-event="close" aria-label="關閉">×</button></header>'
    + `<div class="drawer-body" data-node="drawer.body">${esc(data.body ?? '')}</div>`
    + (actions.length ? `<footer class="drawer-footer" data-node="drawer.footer">${actions.map(a =>
        `<button type="button" data-event="action" data-action="${esc(a.id ?? '')}">${esc(a.label ?? '')}</button>`).join('')}</footer>` : '')
    + '</section></div>';
}
export const DRAWER_CSS = `
.drawer-node{color:var(--drawer-ink,#1d2420)}
.drawer-backdrop{display:block;position:fixed;inset:0;background:rgba(20,24,20,.32)}
.drawer-panel{position:fixed;top:0;right:0;bottom:0;width:min(480px,100vw);display:flex;flex-direction:column;
 background:var(--drawer-bg,#f4f5f1);border:1px solid var(--drawer-border,#d8dbd2)}
.drawer-header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px}
.drawer-header h2{font-size:20px;margin:0}
.drawer-close{min-width:44px;min-height:44px;font-size:20px;background:transparent;border:0;cursor:pointer;color:inherit}
.drawer-body{flex:1;overflow:auto;padding:0 16px 16px;font-size:16px}
.drawer-footer{display:flex;gap:8px;padding:16px;border-top:1px solid var(--drawer-border,#d8dbd2)}
.drawer-footer button{min-height:44px;padding:12px 16px;font-size:16px;font-weight:700;
 background:var(--drawer-accent,#2e5c3f);color:#fff;border:0;border-radius:var(--drawer-radius,12px);cursor:pointer}`;
