// VERI render item web:coupon-code（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'coupon-code';
export const entry =
/*ENTRY-BEGIN*/{
    label: '優惠券折扣碼', variants: ['standard', 'compact'], slots: ['title', 'note', 'coupons'],
    defaults: { title: '優惠券', note: '折扣碼為示範值，出貨前換成真實活動碼並核對到期日與使用條件。', coupons: [
      { code: 'WELCOME10', label: '新客首購', discount: '9 折', category: '新客', expires: '2027-01-31', terms: '滿 NT$1,000 可用，每人限用一次。', status: 'active' },
      { code: 'FREESHIP', label: '免運券', discount: '免運費', category: '運費', expires: '2027-02-15', terms: '全站商品適用，不與其他折扣併用。', status: 'active' },
      { code: 'OLD2026', label: '年末回饋', discount: '折 NT$200', category: '回饋', expires: '2026-12-31', terms: '活動已結束，僅供版面示範。', status: 'expired' }] },
    render: (s, x) => {
      const ST = { active: '可使用', expired: '已到期', used: '已使用' };
      return `<section class="sec coupons" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + ((x.coupons ?? []).length
          ? `<ul class="coupon-list">${list(x.coupons, c => `<li class="coupon-card is-${esc(c.status || 'active')}">`
              + `<div class="coupon-main"><p class="coupon-discount">${esc(c.discount)}</p><h3>${esc(c.label)}</h3>`
              + `<p class="coupon-meta">${[c.category, c.expires ? '到期 ' + c.expires : '', ST[c.status] ?? c.status].filter(Boolean).map(esc).join('・')}</p>`
              + (c.terms ? `<p class="coupon-terms">${esc(c.terms)}</p>` : '') + `</div>`
              + `<div class="coupon-codebox"><code>${esc(c.code)}</code>`
              + `<button type="button" class="coupon-copy" data-wfs-copy="${esc(c.code)}" ${c.status === 'active' ? '' : 'disabled'}>${c.status === 'active' ? '複製折扣碼' : esc(ST[c.status] ?? '不可用')}</button>`
              + `<span class="coupon-status" role="status" aria-live="polite"></span></div></li>`)}</ul>`
          : `<p class="empty">目前沒有可領取的優惠券。</p>`)
        + `</section>`;
    }
  }/*ENTRY-END*/;
