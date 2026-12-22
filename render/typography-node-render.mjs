// typography-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { TYPOGRAPHY_NODE } from '../web/typography-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 字體組照 registry FONT_PAIRS（E3）：A 系統黑體、B 宋體標題＋黑體內文。
export const TYPOGRAPHY_TOKEN_THEMES = {
  '冷石灰森林綠': {
    '--type-font-display': '-apple-system,"PingFang TC","Noto Sans TC",sans-serif',
    '--type-font-title': '-apple-system,"PingFang TC","Noto Sans TC",sans-serif',
    '--type-font-body': '-apple-system,"PingFang TC","Noto Sans TC",sans-serif',
    '--type-ink': '#1d2420', '--type-muted': '#55615a', '--type-accent': '#2e5c3f',
    '--type-display-size': '44px', '--type-heading-size': '20px', '--type-title-size': '16px',
    '--type-body-size': '16px', '--type-caption-size': '13px', '--type-meta-size': '13px',
    '--type-label-size': '13px', '--type-numeric-size': '20px',
    '--type-body-lh': '1.8', '--type-title-lh': '1.375',
  },
  '湖青磚紅': {
    '--type-font-display': '"Songti TC","Noto Serif TC",serif',
    '--type-font-title': '"Songti TC","Noto Serif TC",serif',
    '--type-font-body': '-apple-system,"PingFang TC","Noto Sans TC",sans-serif',
    '--type-ink': '#1e2a2b', '--type-muted': '#5d6b6c', '--type-accent': '#a75154',
    '--type-display-size': '36px', '--type-heading-size': '20px', '--type-title-size': '16px',
    '--type-body-size': '16px', '--type-caption-size': '13px', '--type-meta-size': '13px',
    '--type-label-size': '13px', '--type-numeric-size': '20px',
    '--type-body-lh': '1.7', '--type-title-lh': '1.375',
  },
};
export const typographyTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

/* ---------- 渲染：同一節點組 variant ---------- */
const SLOT_OF = { display: 'display', heading: 'heading', title: 'title', body: 'body',
  caption: 'caption', meta: 'meta', label: 'label', numeric: 'title' };
const TAG_OF = { display: 'h1', heading: 'h2', title: 'h3', body: 'p',
  caption: 'p', meta: 'p', label: 'span', numeric: 'span' };

export function renderTypography(data = {}, { variant = 'body', level = null,
  tone = 'ink', lines = null, align = null } = {}) {
  if (!TYPOGRAPHY_NODE.variants.includes(variant))
    throw new Error(`typography variant「${variant}」不在白模型（${TYPOGRAPHY_NODE.variants.join('/')}），先入庫註冊再用`);
  if (!['ink', 'muted', 'accent'].includes(tone))
    throw new Error(`typography tone「${tone}」不在白模型（ink/muted/accent，E4 三分），先入庫註冊再用`);
  if (lines != null && ![1, 2, 3].includes(lines))
    throw new Error(`typography lines「${lines}」不在白模型（1/2/3 行截斷），先入庫註冊再用`);
  let inner;
  if (variant === 'numeric') {
    if (data.value == null && !data.text)
      throw new Error('typography numeric 須 value（或 text 原樣數字字串）');
    const num = data.value != null ? Number(data.value).toLocaleString('zh-TW') : String(data.text);
    inner = esc(num) + (data.unit
      ? ` <span class="type-unit" data-node="typography.caption">${esc(data.unit)}</span>` : '');
  } else {
    if (!data.text) throw new Error(`typography ${variant} text 必填`);
    inner = esc(data.text);
  }
  if (data.href) inner = `<a class="type-link" href="${esc(data.href)}">${inner}</a>`;
  let tag = TAG_OF[variant];
  if (level != null) {
    if (![1, 2, 3, 4, 5, 6].includes(level))
      throw new Error(`typography level「${level}」不在白模型（h1–h6），先入庫註冊再用`);
    tag = `h${level}`;
  }
  if (variant === 'meta' && data.datetime) tag = 'time';
  const cls = `type-node is-${variant} tone-${tone}`
    + (lines ? ` is-clamp-${lines}` : '') + (align ? ` align-${align}` : '');
  const attrs = `class="${cls}" data-node="typography" data-variant="${variant}"`
    + (tag === 'time' ? ` datetime="${esc(data.datetime)}"` : '');
  return `<${tag} ${attrs}><span data-node="typography.${SLOT_OF[variant]}">${inner}</span></${tag}>`;
}

export const TYPOGRAPHY_CSS = `
.type-node{margin:0;color:var(--type-ink,#1d2420);font-family:var(--type-font-body,inherit);
 line-break:strict;overflow-wrap:break-word}
.type-node.tone-muted{color:var(--type-muted,#55615a)}
.type-node.tone-accent{color:var(--type-accent,#2e5c3f)}
.type-node.is-display{font-family:var(--type-font-display,inherit);
 font-size:var(--type-display-size,44px);font-weight:700;line-height:1.15;
 letter-spacing:var(--type-title-ls,0.1em)}
.type-node.is-heading{font-family:var(--type-font-display,inherit);
 font-size:var(--type-heading-size,20px);font-weight:700;
 line-height:var(--type-title-lh,1.375);letter-spacing:var(--type-title-ls,0.1em)}
.type-node.is-title{font-family:var(--type-font-title,inherit);
 font-size:var(--type-title-size,16px);font-weight:700;
 line-height:var(--type-title-lh,1.375)}
.type-node.is-body{font-size:var(--type-body-size,16px);
 line-height:var(--type-body-lh,1.8);letter-spacing:var(--type-body-ls,0.03em)}
.type-node.is-caption{font-size:var(--type-caption-size,13px);
 line-height:1.6;color:var(--type-muted,#55615a)}
.type-node.is-meta{font-size:var(--type-meta-size,13px);
 line-height:1.6;color:var(--type-muted,#55615a);font-variant-numeric:tabular-nums}
.type-node.is-label{font-size:var(--type-label-size,13px);font-weight:600;
 line-height:1.6;letter-spacing:var(--type-title-ls,0.1em)}
.type-node.is-numeric{font-size:var(--type-numeric-size,20px);font-weight:700;
 line-height:1.375;font-variant-numeric:tabular-nums}
.type-node .type-unit{font-size:var(--type-caption-size,13px);font-weight:400;
 color:var(--type-muted,#55615a)}
.type-node .type-link{color:inherit;text-decoration:underline;
 text-underline-offset:3px;text-decoration-thickness:2px}
.type-node.is-clamp-1,.type-node.is-clamp-2,.type-node.is-clamp-3{
 display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}
.type-node.is-clamp-1{-webkit-line-clamp:1}
.type-node.is-clamp-2{-webkit-line-clamp:2}
.type-node.is-clamp-3{-webkit-line-clamp:3}
.type-node.align-right{text-align:right}
.type-node.align-center{text-align:center}
`;
