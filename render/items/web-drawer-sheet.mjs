// VERI render item web:drawer-sheet（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'drawer-sheet';
export const entry =
/*ENTRY-BEGIN*/{
    label: '抽屜面板', slots: ['openLabel', 'title', 'body', 'actionLabel', 'secondaryLabel'],
    defaults: { openLabel: '打開詳情', title: '湖青帆布袋', body: '16 盎司台灣織造厚磅帆布，雙層縫線加固提把，內袋可放 13 吋筆電，維修保固 2 年，零件價格公開。',
      actionLabel: '加入購物車', secondaryLabel: '關閉' },
    render: (s, x) => `<section class="sec cb-root cb-drawer-sec" id="${s.id}">`
      + `<button type="button" class="cb-btn" data-cb="drawer-open">${escC(x.openLabel)}</button>`
      + `<div class="cb-drawer" data-cb-drawer hidden role="dialog" aria-label="${escC(x.title)}">`
      + `<b class="cb-drawer-title">${escC(x.title)}</b><p>${escC(x.body)}</p>`
      + `<div class="cb-actions"><button type="button" class="cb-cta" data-cb="drawer-action">${escC(x.actionLabel)}</button>`
      + (x.secondaryLabel ? `<button type="button" class="cb-btn" data-cb="drawer-close">${escC(x.secondaryLabel)}</button>` : '')
      + `</div><p class="cb-small" data-cb-drawer-status></p></div></section>`
  }/*ENTRY-END*/;
