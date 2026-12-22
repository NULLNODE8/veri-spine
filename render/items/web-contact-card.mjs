// VERI render item web:contact-card（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'contact-card';
export const entry =
/*ENTRY-BEGIN*/{
    label: '聯絡卡 / 名片', variants: ['standard', 'center'], slots: ['name', 'role', 'org', 'phone', 'email', 'website', 'address', 'note', 'qrImage', 'qrAlt'],
    defaults: {"address":"台北市中正區羅斯福路一段 100 號（示範地址）","email":"hello@example.com","name":"林小安","note":"平日 10:00–18:00 回覆最快；電話、信箱與地址皆為示範資料，出貨前換真實聯絡方式；QR 圖需自備，未提供時顯示誠實佔位。","org":"青禾工作室（示範）","phone":"0912-345-678","qrAlt":"","qrImage":"","role":"主理人","website":"https://example.com"},
    render: (s, x) => {
      const vcard = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(vcardOf(x));
      const tel = String(x.phone || '').replace(/[^0-9+]/g, '');
      return `<section class="sec contact-card" id="${s.id}"><div class="cc-main">`
        + `<h2>${esc(x.name)}</h2>`
        + `<p class="cc-role">${esc(x.role)}${x.org ? '・' + esc(x.org) : ''}</p>`
        + `<ul class="cc-list">`
        + (x.phone ? `<li><span>電話</span><a href="tel:${esc(tel)}">${esc(x.phone)}</a></li>` : '')
        + (x.email ? `<li><span>信箱</span><a href="mailto:${esc(x.email)}">${esc(x.email)}</a></li>` : '')
        + (x.website ? `<li><span>網站</span><a href="${esc(x.website)}" target="_blank" rel="noopener noreferrer">${esc(String(x.website).replace(/^https:\/\//, ''))}</a></li>` : '')
        + (x.address ? `<li><span>地址</span>${esc(x.address)}</li>` : '')
        + `</ul>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<p><a class="cta cta-inline" href="${vcard}" download="${esc(x.name || 'contact')}.vcf">下載聯絡卡（vCard）</a></p>`
        + `</div><figure class="cc-qr">`
        + (x.qrImage ? `<img src="${esc(x.qrImage)}" alt="${esc(x.qrAlt)}">`
                     : `<div class="cc-qr-empty" role="img" aria-label="QR 尚未提供">QR</div>`)
        + `<figcaption>${x.qrImage ? esc(x.qrAlt) : 'QR 尚未提供：把 QR 圖網址填進 qrImage 後顯示，這裡不假裝產生。'}</figcaption>`
        + `</figure></section>`;
    }
  }/*ENTRY-END*/;
