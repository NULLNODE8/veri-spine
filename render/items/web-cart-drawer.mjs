// VERI render item web:cart-drawer（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'cart-drawer';
export const entry =
/*ENTRY-BEGIN*/{
    label: '購物車抽屜', slots: ['items', 'subtotal', 'freeShippingThreshold', 'shippingFee'],
    defaults: { freeShippingThreshold: 1200, shippingFee: 80, subtotal: 1420, items: [
      { id: 'p1', title: '湖青帆布袋（M）', price: 680, qty: 1 },
      { id: 'p2', title: '方格筆記本（A5）', price: 320, qty: 1 },
      { id: 'p3', title: '陶土馬克杯', price: 420, qty: 1 }] },
    render: (s, x) => {
      const items = Array.isArray(x.items) ? x.items : [];
      const th = Number(x.freeShippingThreshold ?? 1200), fee = Number(x.shippingFee ?? 80);
      const sub = items.reduce((a, it) => a + Number(it.price || 0) * Number(it.qty || 0), 0);
      const count = items.reduce((a, it) => a + Number(it.qty || 0), 0);
      const state = !items.length ? '空' : sub >= th ? '達免運' : '有品項';
      const ship = !items.length || sub >= th ? 0 : fee;
      const rows = items.length ? listM(items, it => `<li class="cm-cart-row" data-item-id="${escM(it.id)}">`
        + `<div class="cm-cart-info"><span class="cm-cart-title">${escM(it.title)}</span><span class="cm-cart-unit">${moneyM(it.price)}</span></div>`
        + `<div class="cm-qty-ctrl" role="group" aria-label="數量調整">`
        + `<button type="button" class="cm-btn cm-btn-ghost cm-qty-btn" data-cart-act="dec" data-id="${escM(it.id)}" aria-label="減少數量">−</button>`
        + `<span class="cm-qty-val" data-qty-val>${Number(it.qty)}</span>`
        + `<button type="button" class="cm-btn cm-btn-ghost cm-qty-btn" data-cart-act="inc" data-id="${escM(it.id)}" aria-label="增加數量">＋</button></div>`
        + `<span class="cm-cart-line-total cm-num">${moneyM(Number(it.price) * Number(it.qty))}</span></li>`)
        : '<li class="cm-empty-msg">購物車是空的。</li>';
      const note = state === '空' ? `滿 ${moneyM(th)} 免運（未達運費 ${moneyM(fee)}）`
        : state === '達免運' ? '已達免運門檻，運費 NT$0' : `再買 ${moneyM(th - sub)} 即享免運`;
      return `<section class="sec cm-root" id="${s.id}"><div class="cm-comp cm-cart-trigger-bar" data-component="cart-drawer-bar">`
        + `<div class="cm-cart-bar-meta"><span class="cm-tag" data-cart-state-tag>${state}</span>`
        + `<span data-cart-summary-text>目前 ${count} 件・小計 ${moneyM(sub)}</span></div>`
        + `<button type="button" class="cm-btn cm-btn-primary" data-cart-open aria-controls="${s.id}-panel" aria-expanded="false">開啟購物車抽屜（<span data-cart-count>${count}</span>）</button></div>`
        + `<div class="cm-drawer-backdrop" data-cart-backdrop hidden></div>`
        + `<aside id="${s.id}-panel" class="cm-drawer" data-component="cart-drawer" data-state="${state}" data-threshold="${th}" data-fee="${fee}" role="dialog" aria-modal="true" aria-labelledby="${s.id}-title" hidden>`
        + `<header class="cm-drawer-head"><h3 id="${s.id}-title">購物車抽屜</h3>`
        + `<button type="button" class="cm-btn cm-btn-ghost" data-cart-close aria-label="關閉購物車抽屜">關閉</button></header>`
        + `<p class="cm-ship-banner" data-cart-ship-note>${escM(note)}</p><ul class="cm-cart-list" data-cart-list>${rows}</ul>`
        + `<dl class="cm-ledger" data-cart-ledger>`
        + `<div class="cm-ledger-row"><dt>商品小計</dt><dd class="cm-num" data-cart-subtotal>${moneyM(sub)}</dd></div>`
        + `<div class="cm-ledger-row"><dt>運費</dt><dd class="cm-num" data-cart-shipping>${ship === 0 && items.length ? 'NT$0（已達免運）' : moneyM(ship)}</dd></div>`
        + `<div class="cm-ledger-row cm-ledger-total"><dt>應付總額（含稅）</dt><dd class="cm-num cm-price-accent" data-cart-total>${moneyM(sub + ship)}</dd></div></dl>`
        + `<div class="cm-drawer-actions"><button type="button" class="cm-btn cm-btn-ghost" data-cart-clear>清空購物車</button>`
        + `<button type="button" class="cm-btn cm-btn-primary" data-cart-checkout ${items.length ? '' : 'disabled'}>送出示範訂單</button></div></aside></section>`;
    }
  }/*ENTRY-END*/;
