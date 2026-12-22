// VERI render item web:stock-badge（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'stock-badge';
export const entry =
/*ENTRY-BEGIN*/{
    label: '庫存狀態標記', slots: ['stock', 'lowThreshold', 'label'],
    defaults: { stock: 12, lowThreshold: 5, label: '' },
    render: (s, x) => `<section class="sec cm-root" id="${s.id}">${badgeM(x.stock, x.lowThreshold ?? 5, x.label || '')}</section>`
  }/*ENTRY-END*/;
