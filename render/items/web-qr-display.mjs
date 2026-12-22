// VERI render item web:qr-display（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'qr-display';
export const entry =
/*ENTRY-BEGIN*/{
    label: 'QR 條碼展示', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"category":"連結","image":"","imageAlt":"","kind":"qr","label":"官網","note":"示範網址，出貨前換真實連結與 QR 圖。","value":"https://example.com"},{"category":"連結","image":"","imageAlt":"","kind":"qr","label":"電子菜單","note":"示範網址，掃碼看菜單與價格。","value":"https://example.com/menu"},{"category":"會員","image":"","imageAlt":"","kind":"barcode","label":"會員條碼","note":"示範編號，結帳時出示累積點數。","value":"MEMBER-0001"}],"note":"QR／條碼圖需自備；未提供圖片時顯示誠實佔位，不假裝產生。","title":"掃碼資訊"},
    render: (s, x) => `<section class="sec qr" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + ((x.items ?? []).length
        ? `<ul class="qr-list">${list(x.items, it => `<li class="qr-card">`
            + (it.image
              ? `<figure class="qr-fig"><img src="${esc(it.image)}" alt="${esc(it.imageAlt)}"></figure>`
              : `<div class="qr-placeholder" role="img" aria-label="尚未提供${it.kind === 'barcode' ? '條碼' : ' QR'}圖">${it.kind === 'barcode' ? '尚未提供條碼圖' : '尚未提供 QR 圖'}</div>`)
            + `<h3>${esc(it.label)}</h3>`
            + `<p class="qr-meta">${[it.kind === 'barcode' ? '條碼' : 'QR Code', it.category, it.note].filter(Boolean).map(esc).join('・')}</p>`
            + `<div class="qr-valuebox"><code>${esc(it.value)}</code>`
            + `<button type="button" class="qr-copy" data-wfs-copy="${esc(it.value)}">複製內容</button>`
            + `<span class="copy-status" role="status" aria-live="polite"></span></div></li>`)}</ul>`
        : `<p class="empty">目前沒有掃碼資訊。</p>`)
      + `</section>`
  }/*ENTRY-END*/;
