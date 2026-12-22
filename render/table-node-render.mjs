// table-node.mjs 渲染層（token themes＋render＋css，2026-12-22 批2 自定義檔移出）
import { TABLE_NODE } from '../web/table-node.mjs';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const TABLE_TOKEN_THEMES = {
  '冷石灰森林綠': { '--table-bg': '#f4f5f1', '--table-ink': '#1d2420', '--table-muted': '#55615a',
    '--table-accent': '#2e5c3f', '--table-border': '#d8dbd2', '--table-radius': '12px' },
  '湖青磚紅': { '--table-bg': '#fffdf8', '--table-ink': '#1e2a2b', '--table-muted': '#5d6b6c',
    '--table-accent': '#a75154', '--table-border': '#e3ddd0', '--table-radius': '12px' },
};
export const tableTokenCss = (selector, tokens) =>
  `${selector}{${Object.entries(tokens).map(([k, v]) => `${k}:${v}`).join(';')}}`;

export function renderTable(data = {}, { variant = 'standard', state = 'default' } = {}) {
  if (!TABLE_NODE.variants.includes(variant))
    throw new Error(`table variant「${variant}」不在白模型（${TABLE_NODE.variants.join('/')}），先入庫註冊再用`);
  const columns = (data.columns ?? []).slice(0, variant === 'comparison' ? 4 : 8);
  if (!columns.length) throw new Error('table columns 必填（欄 1–8）');
  const rows = (data.rows ?? []).slice(0, variant === 'comparison' ? 20 : 50);
  for (const r of rows)
    if ((r ?? []).length !== columns.length)
      throw new Error(`table 每列格數須等於欄數 ${columns.length}（E3）`);
  const rec = Number.isInteger(data.recommended) ? data.recommended : -1;
  const head = columns.map((c, i) =>
    `<th data-node="table.cell"${i === rec ? ' class="is-recommended"' : ''}>${esc(c)}</th>`).join('');
  const body = rows.length ? rows.map(r =>
    `<tr data-node="table.row">${r.map((v, i) =>
      `<td data-node="table.cell"${i === rec ? ' class="is-recommended"' : ''}>${esc(v)}</td>`).join('')}</tr>`).join('')
    : `<tr data-node="table.row"><td data-node="table.cell" colspan="${columns.length}">尚無資料</td></tr>`;
  return `<div class="table-node is-${variant}" data-node="table" data-variant="${variant}" data-state="${esc(state)}">`
    + `<table>${data.caption ? `<caption data-node="table.caption">${esc(data.caption)}</caption>` : ''}`
    + `<thead data-node="table.head"><tr>${head}</tr></thead>`
    + `<tbody data-node="table.body">${body}</tbody>`
    + (data.footer ? `<tfoot data-node="table.footer"><tr><td colspan="${columns.length}">${esc(data.footer)}</td></tr></tfoot>` : '')
    + '</table></div>';
}
export const TABLE_CSS = `
.table-node{overflow-x:auto;background:var(--table-bg,#f4f5f1);color:var(--table-ink,#1d2420);
 border:1px solid var(--table-border,#d8dbd2);border-radius:var(--table-radius,12px)}
.table-node table{border-collapse:collapse;width:100%;font-size:16px}
.table-node caption{text-align:left;font-size:20px;font-weight:700;padding:16px}
.table-node th,.table-node td{padding:12px 16px;text-align:left;border-top:1px solid var(--table-border,#d8dbd2)}
.table-node th{font-size:13px;color:var(--table-muted,#55615a)}
.table-node .is-recommended{background:var(--table-bg,#f4f5f1);font-weight:700}
.table-node tfoot td{font-size:13px;color:var(--table-muted,#55615a)}`;
