// VERI render item web:variant-picker（來源 skeletons-commerce.mjs，entry 原文逐字，勿手改 marker 間）
import { escM, listM, moneyM, stockInfoM, badgeM, pickerM, AXES } from '../helpers-commerce.mjs';
export const id = 'variant-picker';
export const entry =
/*ENTRY-BEGIN*/{
    label: '尺寸顏色規格選擇器', slots: ['axes'],
    defaults: { axes: AXES },
    render: (s, x) => `<section class="sec cm-root" id="${s.id}"><div class="cm-comp cm-variant-picker" data-component="variant-picker">${pickerM(x.axes || [])}</div></section>`
  }/*ENTRY-END*/;
