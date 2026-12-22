// VERI render item web:toast-stack（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'toast-stack';
export const entry =
/*ENTRY-BEGIN*/{
    label: '通知提示 toast', variants: ['standard', 'undo'], slots: ['title', 'items'],
    defaults: {"items":[{"message":"已加入購物車，結帳前可再調整數量","kind":"success","stay":"3.5"},{"message":"已移除湖青帆布袋，七秒內可復原","kind":"undo","stay":"7"},{"message":"手工陶杯庫存只剩 2 件，售完不補","kind":"info","stay":"3.5"}],"title":"提示訊息（示範：成功停留三點五秒、復原停留七秒、同時最多三張）"},
    render: (s, x) => `<section class="sec toast-sec" id="${s.id}"><h2>${esc(x.title)}</h2><div class="toast-stack" role="status" aria-live="polite">${list((x.items || []).slice(0, 3), it =>
      `<div class="wfs-toast is-${esc(it.kind)}" data-stay="${esc(it.stay)}"><span>${esc(it.message)}</span>${it.kind === 'undo' ? '<button type="button" class="toast-undo">復原</button>' : ''}<button type="button" class="toast-close" aria-label="關閉提示">×</button></div>`)}</div></section>`
  }/*ENTRY-END*/;
