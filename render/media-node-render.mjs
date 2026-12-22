// media-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { MEDIA_NODE } from '../web/media-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const MEDIA_TOKEN_THEMES = {
  '冷石灰森林綠': { '--media-bg': '#f4f5f1', '--media-ink': '#1d2420', '--media-muted': '#55615a',
    '--media-accent': '#2e5c3f', '--media-border': '#d8dbd2', '--media-radius': '12px' },
  '湖青磚紅': { '--media-bg': '#fffdf8', '--media-ink': '#1e2a2b', '--media-muted': '#5d6b6c',
    '--media-accent': '#a75154', '--media-border': '#e3ddd0', '--media-radius': '12px' },
};
export const mediaTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

export function renderMedia(data = {}, { variant = 'wall', state = 'placeholder' } = {}) {
  if (!MEDIA_NODE.variants.includes(variant))
    throw new Error(`media variant「${variant}」不在白模型（${MEDIA_NODE.variants.join('/')}），先入庫註冊再用`);
  if (data.src && !data.alt) throw new Error('media 圖片 alt 必填（E3）');
  if (data.src && !/^(data:image\/|https:\/\/)/.test(data.src))
    throw new Error('media 圖片來源只准 data:image/https（E3）');
  const items = (data.items ?? []).slice(0, 12);
  const main = data.src
    ? `<img data-node="media.media" src="${esc(data.src)}" alt="${esc(data.alt)}">`
    : `<span class="media-placeholder" data-node="media.media" role="img" aria-label="${esc(data.alt ?? data.title ?? '媒體佔位')}">${esc(data.title ?? '媒體')}</span>`;
  const wall = variant === 'wall' && items.length
    ? `<span class="media-wall">${items.map(it =>
        `<span class="media-tile" data-node="media.media">${esc(it.label ?? it.alt ?? '')}</span>`).join('')}</span>` : '';
  const controls = ['video', 'carousel', 'compare', 'lightbox'].includes(variant)
    ? `<span class="media-controls" data-node="media.controls"><button type="button" data-event="${variant === 'video' ? 'play' : 'open'}">${variant === 'video' ? '播放' : '開啟'}</button></span>` : '';
  return `<figure class="media-node is-${variant}" data-node="media" data-variant="${variant}" data-state="${esc(state)}">`
    + `<span class="media-frame" data-node="media.frame">${wall || main}${controls}</span>`
    + (data.caption ? `<figcaption data-node="media.caption">${esc(data.caption)}</figcaption>` : '')
    + '</figure>';
}
export const MEDIA_CSS = `
.media-node{margin:0;color:var(--media-ink,#1d2420)}
.media-frame{display:block;position:relative;background:var(--media-bg,#f4f5f1);
 border:1px solid var(--media-border,#d8dbd2);border-radius:var(--media-radius,12px);overflow:hidden}
.media-frame img{display:block;width:100%;height:auto}
.media-placeholder{display:flex;align-items:center;justify-content:center;min-height:160px;
 font-size:20px;font-weight:700;color:var(--media-muted,#55615a);padding:16px;text-align:center}
.media-wall{display:grid;grid-template-columns:1fr;gap:8px;padding:16px}
@media (min-width:641px){.media-wall{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}}
.media-tile{display:flex;align-items:center;justify-content:center;min-height:44px;padding:12px;
 font-size:16px;background:var(--media-bg,#f4f5f1);border:1px solid var(--media-border,#d8dbd2);
 border-radius:var(--media-radius,12px)}
.media-controls{position:absolute;right:12px;bottom:12px}
.media-controls button{min-height:44px;padding:12px 16px;font-size:16px;font-weight:700;
 background:var(--media-accent,#2e5c3f);color:#fff;border:0;border-radius:var(--media-radius,12px);cursor:pointer}
.media-node figcaption{font-size:13px;color:var(--media-muted,#55615a);margin-top:8px}`;
