// timeline-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { TIMELINE_NODE, CAPACITY } from '../web/timeline-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const TIMELINE_TOKEN_THEMES = {
  '冷石灰森林綠': { '--timeline-bg': '#f4f5f1', '--timeline-ink': '#1d2420', '--timeline-muted': '#55615a',
    '--timeline-accent': '#2e5c3f', '--timeline-border': '#d8dbd2', '--timeline-radius': '12px' },
  '湖青磚紅': { '--timeline-bg': '#fffdf8', '--timeline-ink': '#1e2a2b', '--timeline-muted': '#5d6b6c',
    '--timeline-accent': '#a75154', '--timeline-border': '#e3ddd0', '--timeline-radius': '12px' },
};
export const timelineTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

export function renderTimeline(items = [], { variant = 'vertical', currentId = null } = {}) {
  if (!TIMELINE_NODE.variants.includes(variant))
    throw new Error(`timeline variant「${variant}」不在白模型（${TIMELINE_NODE.variants.join('/')}），先入庫註冊再用`);
  const capped = (items ?? []).slice(0, CAPACITY[variant]);
  if (!capped.length) throw new Error('timeline items 必填（至少 1 節點）');
  const statusOf = it => it.status ?? (it.id != null && it.id === currentId ? 'current' : 'todo');
  if (capped.filter(it => statusOf(it) === 'current').length > 1)
    throw new Error('timeline 目前節點恰 ≤1（E3）');
  const rows = capped.map(it => {
    const st = statusOf(it);
    return `<li class="timeline-item is-${esc(st)}" data-node="timeline.node" data-state="${esc(st)}"`
      + `${st === 'current' ? ' aria-current="step"' : ''}>`
      + '<span class="timeline-dot" aria-hidden="true"></span>'
      + `<span class="timeline-content" data-node="timeline.content">`
      + (it.meta ? `<span class="timeline-meta" data-node="timeline.meta">${esc(it.meta)}</span>` : '')
      + `<span class="timeline-title">${esc(it.title ?? '')}</span>`
      + (it.body ? `<span class="timeline-body">${esc(it.body)}</span>` : '')
      + '</span></li>';
  }).join('');
  return `<ol class="timeline-node is-${variant}" data-node="timeline" data-variant="${variant}">${rows}</ol>`;
}
export const TIMELINE_CSS = `
.timeline-node{list-style:none;margin:0;padding:0;color:var(--timeline-ink,#1d2420)}
.timeline-item{display:flex;gap:12px;align-items:flex-start;padding:12px 16px;border-radius:var(--timeline-radius,12px)}
.timeline-item.is-current{background:var(--timeline-bg,#f4f5f1);font-weight:700}
.timeline-dot{flex:none;width:12px;height:12px;margin-top:6px;border-radius:50%;
 border:2px solid var(--timeline-accent,#2e5c3f);background:transparent}
.timeline-item.is-done .timeline-dot{background:var(--timeline-accent,#2e5c3f)}
.timeline-item.is-current .timeline-dot{background:var(--timeline-accent,#2e5c3f);outline:3px solid var(--timeline-border,#d8dbd2)}
.timeline-content{display:flex;flex-direction:column;gap:2px}
.timeline-meta{font-size:13px;color:var(--timeline-muted,#55615a)}
.timeline-title{font-size:16px}
.timeline-body{font-size:13px;color:var(--timeline-muted,#55615a)}`;
