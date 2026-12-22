// VERI render item web:commerce-shipping-export（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'commerce-shipping-export';
export const entry =
/*ENTRY-BEGIN*/{label:'出貨匯出',slots:['title','note','actions'],defaults:{title:'賣貨便出貨匯出（範例）',note:'已付款訂單整理成官方範例檔格式，匯出後上傳賣貨便批次出貨，追蹤號回填後通知客人',actions:[{label:'匯出官方範例出貨檔'},{label:'匯入物流追蹤號碼'},{label:'寄出出貨通知給客人'}]},render:(s,x)=>headE(s,'ex-tm',x.title)+`<p class="cb-small">${escE(x.note)}</p><div class="ex-row">`+listE(x.actions,t=>`<button type="button" class="cm-btn" data-ex-pick aria-pressed="false">${escE(t.label)}</button>`)+'</div><p class="cb-small" data-ex-status role="status">官方範例檔格式匯出（示範）</p></section>'}/*ENTRY-END*/;
