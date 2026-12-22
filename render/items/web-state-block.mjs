// VERI render item web:state-block（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'state-block';
export const entry =
/*ENTRY-BEGIN*/{
    label: '三態塊', slots: ['kind', 'title', 'body', 'actionLabel'],
    defaults: { kind: 'empty', title: '還沒有商品', body: '清單是空的，還沒有加入任何商品，先去逛逛本週選物。', actionLabel: '看商品' },
    render: (s, x) => `<section class="sec cb-root cb-state-sec" id="${s.id}">`
      + `<div class="cb-state" data-cb-state data-kind="${escC(x.kind)}">`
      + `<b class="cb-state-title" data-cb-state-title>${escC(x.title)}</b>`
      + `<p data-cb-state-body>${escC(x.body)}</p>`
      + (x.actionLabel ? `<button type="button" class="cb-btn" data-cb="state-action">${escC(x.actionLabel)}</button>` : '')
      + `</div><div class="cb-actions cb-state-switch" aria-label="三態示範切換">`
      + `<button type="button" class="cb-btn" data-cb-state-set="empty">空</button>`
      + `<button type="button" class="cb-btn" data-cb-state-set="loading">載入</button>`
      + `<button type="button" class="cb-btn" data-cb-state-set="error">錯誤</button></div></section>`
  }/*ENTRY-END*/;
