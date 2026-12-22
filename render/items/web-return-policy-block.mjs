// VERI render item web:return-policy-block（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'return-policy-block';
export const entry =
/*ENTRY-BEGIN*/{
    label: '退換貨政策摘要塊', slots: ['days', 'conditions', 'fullText'],
    defaults: { days: 7, conditions: [
        '收貨次日起 7 日鑑賞期，免運退貨。',
        '須全新未使用，包裝吊牌贈品完整。',
        '貼身與客製商品不適用鑑賞期。',
        '瑕疵寄錯由賣方負擔運費換貨。'],
      fullText: '示範文字：收貨次日起 7 日內於訂單查詢頁申請退換，產生超商代碼或宅配取件；驗收後 5 個工作天內原方式退款，不倒扣原運費。' },
    render: (s, x) => `<section class="sec cm-root" id="${s.id}"><div class="cm-comp cm-return-policy" data-component="return-policy-block" data-state="正常">`
      + `<div class="cm-rp-head"><h3>退換貨政策：${Number(x.days ?? 7)} 日鑑賞期</h3><span class="cm-tag" data-rp-state-tag>正常</span></div>`
      + `<ul class="cm-rp-list">${listM(x.conditions, c => `<li>${escM(c)}</li>`)}</ul>`
      + `<div class="cm-rp-full" data-rp-full hidden><p>${escM(x.fullText || '')}</p></div>`
      + `<button type="button" class="cm-btn cm-btn-ghost" data-rp-toggle aria-expanded="false">展開全文</button></div></section>`
  }/*ENTRY-END*/;
