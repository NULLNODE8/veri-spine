// progress-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { PROGRESS_NODE } from '../web/progress-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const PROGRESS_TOKEN_THEMES = {
  '冷石灰森林綠': { '--progress-track': '#dfe5dc', '--progress-bar': '#2e5c3f',
    '--progress-ink': '#1d2420', '--progress-muted': '#55615a' },
  '湖青磚紅': { '--progress-track': '#e3dcd2', '--progress-bar': '#a75154',
    '--progress-ink': '#1e2a2b', '--progress-muted': '#5d6b6c' },
};
export const progressTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

export const PROGRESS_SIZES = { xs: 4, sm: 10, md: 16, lg: 24 };

/* ---------- 渲染：同一節點組 variant ---------- */
export function renderProgress(data = {}, { variant = 'standard', size = 'md',
  state = 'default' } = {}) {
  if (!PROGRESS_NODE.variants.includes(variant))
    throw new Error(`progress variant「${variant}」不在白模型（${PROGRESS_NODE.variants.join('/')}），先入庫註冊再用`);
  const h = PROGRESS_SIZES[variant === 'reading' ? 'xs' : size];
  if (!h) throw new Error(`progress size「${size}」不在四檔（xs/sm/md/lg）`);
  const max = Number(data.max ?? 100) || 100;
  const value = Math.min(max, Math.max(0, Number(data.value ?? 0) || 0));
  const pct = Math.round(value / max * 100);
  const complete = state === 'complete' || value >= max;
  const label = String(data.label ?? '').slice(0, 16); // label ≤16 字（E4）
  const head = variant !== 'reading' && (label || data.percentage !== false)
    ? `<div class="progress-head">${label
        ? `<span class="progress-label" data-node="progress.label">${esc(label)}</span>` : '<span></span>'}`
      + `<span class="progress-pct" data-node="progress.percentage">${pct}%</span></div>` : '';
  const tooltip = variant === 'standard' && data.tooltip
    ? `<span class="progress-tip" data-node="progress.tooltip" style="left:${pct}%">${esc(data.tooltip)}</span>` : '';
  const marks = variant !== 'reading' && Array.isArray(data.marks) && data.marks.length
    ? `<div class="progress-marks" data-node="progress.marks"><span>${esc(data.marks[0] ?? '')}</span>`
      + `<span>${esc(data.marks[1] ?? '')}</span></div>` : '';
  return `<div class="progress-node is-${variant}${complete ? ' is-complete' : ''}"`
    + ` data-node="progress" data-variant="${variant}" data-event="${complete ? 'complete' : 'progress'}">`
    + head
    + `<div class="progress-track" data-node="progress.track" style="height:${h}px">${tooltip}`
    + `<div class="progress-bar" data-node="progress.bar" role="progressbar"`
    + ` aria-label="${esc(label || '進度')}" aria-valuenow="${value}" aria-valuemin="0"`
    + ` aria-valuemax="${max}" style="width:${pct}%"></div></div>`
    + marks + '</div>';
}

export const PROGRESS_CSS = `
.progress-node{position:relative;padding-top:24px;margin-bottom:16px;box-sizing:border-box;
 font-family:inherit;color:var(--progress-ink,#1d2420)}
.progress-node.is-reading{padding-top:0;margin-bottom:0}
.progress-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}
.progress-label{font-size:13px;font-weight:600}
.progress-pct{font-size:16px;font-weight:600}
.progress-track{position:relative;border-radius:4px;overflow:visible;
 background:var(--progress-track,#dfe5dc)}
.progress-node.is-inverse .progress-track{background:var(--progress-ink,#1d2420)}
.progress-bar{height:100%;border-radius:4px;background:var(--progress-bar,#2e5c3f);
 transition:width 240ms ease}
.progress-tip{position:absolute;bottom:calc(100% + 6px);transform:translateX(-50%);
 padding:4px 6px;border-radius:3px;background:rgba(0,0,0,.8);color:#fff;
 font-size:13px;line-height:1;white-space:nowrap}
.progress-marks{display:flex;justify-content:space-between;margin-top:4px;
 font-size:13px;color:var(--progress-muted,#55615a)}
@media (prefers-reduced-motion:reduce){.progress-bar{transition:none}}
`;
