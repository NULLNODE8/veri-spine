// VERI render item web:checkout-steps（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'checkout-steps';
export const entry =
/*ENTRY-BEGIN*/{
    label: '結帳步驟指示', variants: ['standard', 'compact'], slots: ['title', 'note', 'steps'],
    defaults: {"note":"目前步驟會標示出來，完成的打勾；總價先講清，付款前不再加錢。","steps":[{"detail":"湖青帆布袋 NT$680＋磚紅筆記本 NT$320，合計 NT$1,000 達免運門檻","label":"購物車","status":"done"},{"detail":"收件人林小安、台北市信義區；宅配預計 12/23 送達","label":"填寫資料","status":"current"},{"detail":"信用卡或貨到付款；不接真金流的示範頁面會明標","label":"付款","status":"todo"},{"detail":"訂單成立後寄確認信，出貨再寄一次追蹤連結","label":"完成","status":"todo"}],"title":"結帳・總計 NT$1,000 免運"},
    render: (s, x) => {
      const steps = x.steps ?? [];
      const done = steps.filter(st => st.status === 'done').length;
      const pct = steps.length ? Math.round(done / steps.length * 100) : 0;
      return `<section class="sec checkoutsteps-sec" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<div class="checkout-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="結帳完成度"><i style="transform:scaleX(${pct / 100})"></i></div>`
        + `<ol class="checkout-steps">${list(steps, (st, i) =>
            `<li class="checkout-step is-${esc(st.status)}"${st.status === 'current' ? ' aria-current="step"' : ''}>`
            + `<span class="checkout-mark" aria-hidden="true">${st.status === 'done' ? '✓' : i + 1}</span>`
            + `<span class="checkout-label">${esc(st.label)}</span>`
            + (st.detail ? `<span class="checkout-detail">${esc(st.detail)}</span>` : '')
            + `<span class="checkout-state">${st.status === 'done' ? '已完成' : st.status === 'current' ? '目前步驟' : '待完成'}</span></li>`)}</ol></section>`;
    }
  }/*ENTRY-END*/;
