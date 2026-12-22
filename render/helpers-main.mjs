// VERI render helpers（main-web，由 gen-items.mjs 自 skeletons.mjs 原文切片生成）
// 骨架元件庫：12 骨架 + 12 mahou 效果對照。
// 骨架只管結構與比例，顏色/字級吃 direction.tokens，內容吃 slots。
// 本檔瀏覽器相容（無 Node API），編輯器與編譯器共用同一份。
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const money = n => 'NT$' + Number(n).toLocaleString('zh-TW');
export const list = (arr, fn) => (Array.isArray(arr) ? arr : []).map(fn).join('');
// 無真照片佔位磚（RESEARCH 圖牆學習，使用者拍板套 web builder 預設）：
// 中性紙色階輪替（明度差 ≤8%）、深色磚全牆 ≤1、強調色全牆 ≤1 處 8px 記號；
// 磚內索引（編號＋年份＋類別 13px）＋一個大字（磚高約 52%、不透明 10–16%），
// 禁置中假圖示。真圖到位同格換圖、caption 不動。
export const phGlyph = label => {
  const m = String(label ?? '').match(/[㐀-鿿A-Za-z0-9]/);
  return m ? m[0].toUpperCase() : '字';
};
export const phSplit = label => String(label ?? '').split(/\s*[—–]\s*/).filter(Boolean);
export const placeholderFace = ({ index = 0, total = 1, label = '', year = '', category = '', cover } = {}) => {
  const dark = index === 1 && total >= 3;
  const tone = dark ? 'ph-dark' : 'ph-tone-' + (index % 3);
  const parts = phSplit(label);
  const cat = category || (parts.length > 1 ? parts.slice(1).join(' — ') : '');
  const cov = cover === undefined ? (parts.length > 1 ? parts[0] : '') : cover;
  return `<div class="tile-face ${tone}" aria-hidden="true">`
    + `<div class="ph-meta"><span>${String(index + 1).padStart(2, '0')}</span><span>${esc(year)}</span></div>`
    + `<div class="ph-rule"></div>`
    + (cov ? `<div class="ph-cover">${esc(cov)}</div>` : '')
    + `<div class="ph-glyph">${esc(phGlyph(cov || label))}</div>`
    + (index === 0 ? '<div class="ph-mark"></div>' : '')
    + (cat ? `<div class="ph-idx">${esc(cat)}</div>` : '')
    + '</div>';
};
// 共用 stepper 元件（2026-12-21 使用者定：本團商品與限量清單按鈕與效果要一樣）：
// ledger-list／shop-grid／restaurant-menu／購物車抽屜同一 HTML/CSS/JS，
// 44px 按鈕、20px 數量、按下回饋/數量 bump/到頂售完/選取強調同一套參數。
export const stepperHtml = ({ name = '', minusAttrs = '', plusAttrs = '', countAttrs = '' } = {}) =>
  `<span class="wfs-stepper"><button type="button" class="wfs-step-btn wfs-step-minus" ${minusAttrs} aria-label="減少 ${esc(name)}" disabled>−</button>`
  + `<output class="wfs-step-count" ${countAttrs} aria-label="${esc(name)} 數量">0</output>`
  + `<button type="button" class="wfs-step-btn wfs-step-plus" ${plusAttrs} aria-label="增加 ${esc(name)}">＋</button></span>`;
// YouTube 連結/ID 解析（v32）：只認 11 碼 ID 與官方網域，不猜
export const youtubeIdOf = v => {
  const s = String(v ?? '').trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
};

// vCard 產生（v42）：欄位跳脫 ; , 與換行，成品下載 .vcf 用
export const vcardOf = x => {
  const e = v => String(v ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + e(x.name)];
  if (x.org) lines.push('ORG:' + e(x.org));
  if (x.role) lines.push('TITLE:' + e(x.role));
  if (x.phone) lines.push('TEL;TYPE=CELL:' + e(x.phone));
  if (x.email) lines.push('EMAIL:' + e(x.email));
  if (x.website) lines.push('URL:' + e(x.website));
  if (x.address) lines.push('ADR:;;' + e(x.address) + ';;;;');
  if (x.note) lines.push('NOTE:' + e(x.note));
  lines.push('END:VCARD');
  return lines.join('\r\n');
};

