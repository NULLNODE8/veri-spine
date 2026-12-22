// VERI render item web:order-confirmation（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'order-confirmation';
export const entry =
/*ENTRY-BEGIN*/{
    label: '下單完成確認', slots: ['orderId', 'status', 'shippingFee', 'freeShippingThreshold', 'items', 'next'],
    defaults: { orderId: 'DEMO-20261222-001', status: '成功', shippingFee: 80, freeShippingThreshold: 1200,
      items: [
        { title: '湖青帆布袋（M）', qty: 1, price: 680 },
        { title: '方格筆記本（A5）', qty: 2, price: 320 },
        { title: '陶土馬克杯', qty: 1, price: 420 }],
      next: [
        { label: '繼續瀏覽商品', href: '#goods-zone' },
        { label: '查看退換貨政策', href: '#return-policy-section' },
        { label: '查詢訂單進度', href: '#order-tracking' }] },
    render: (s, x) => {
      const items = Array.isArray(x.items) ? x.items : [];
      const status = x.status === '付款待確認' ? '付款待確認' : '成功';
      const sub = items.reduce((a, it) => a + Number(it.price || 0) * Number(it.qty || 0), 0);
      const fee = sub >= Number(x.freeShippingThreshold ?? 1200) || sub === 0 ? 0 : Number(x.shippingFee ?? 80);
      const notice = status === '成功' ? '示範訂單已建立（未接真金流與後端），以下為帳本明細。'
        : '示範訂單已建立，等待付款確認（ATM 轉帳保留 24 小時，無真金流）。';
      return `<section class="sec cm-root" id="${s.id}"><div class="cm-comp cm-order-confirm" data-component="order-confirmation" data-state="${status}">`
        + `<div class="cm-oc-head"><div><p class="cm-kicker">訂單確認（示範用・未接真金流）</p>`
        + `<h3>訂單編號：<span class="cm-num" data-oc-id>${escM(x.orderId || 'DEMO-20261222-001')}</span></h3></div>`
        + `<span class="cm-tag" data-oc-status-tag>${status}</span></div>`
        + `<p class="cm-oc-notice" data-oc-notice>${escM(notice)}</p>`
        + `<div class="cm-oc-toggle" role="group" aria-label="切換訂單狀態示範">`
        + `<button type="button" class="cm-btn cm-btn-ghost" data-oc-set="成功" aria-pressed="${status === '成功'}">成功態</button>`
        + `<button type="button" class="cm-btn cm-btn-ghost" data-oc-set="付款待確認" aria-pressed="${status === '付款待確認'}">付款待確認態</button></div>`
        + `<div class="cm-table-wrap"><table class="cm-table"><thead><tr><th>品項</th><th class="cm-num">數量</th><th class="cm-num">小計</th></tr></thead>`
        + `<tbody data-oc-tbody>${listM(items, it => `<tr><td>${escM(it.title)}</td><td class="cm-num">${Number(it.qty)}</td><td class="cm-num">${moneyM(Number(it.price) * Number(it.qty))}</td></tr>`)}</tbody>`
        + `<tfoot><tr><td colspan="2">運費</td><td class="cm-num" data-oc-ship>${fee === 0 ? 'NT$0（已達免運）' : moneyM(fee)}</td></tr>`
        + `<tr class="cm-tfoot-total"><td colspan="2">應付總額（含稅）</td><td class="cm-num cm-price-accent" data-oc-total>${moneyM(sub + fee)}</td></tr></tfoot></table></div>`
        + `<div class="cm-oc-next">${listM(x.next, n => `<a class="cm-btn cm-btn-ghost" href="${escM(n.href)}">${escM(n.label)}</a>`)}</div></div></section>`;
    }
  }/*ENTRY-END*/;
