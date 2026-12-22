// VERI render item web:commerce-order-lookup（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'commerce-order-lookup';
export const entry =
/*ENTRY-BEGIN*/{ label: '查單雙驗證', slots: ['title', 'fields', 'actionLabel'],
    defaults: { title: '查詢訂單', actionLabel: '查單', fields: [{ label: '訂單編號', placeholder: 'D260101-1200-AB12' }, { label: '手機末三碼', placeholder: '678' }] },
    render: (s, x) => headE(s, 'ex-lookup', x.title) + listE(x.fields, f => `<label class="cb-field"><span>${escE(f.label)}</span><input class="cm-input" data-ex-lookup placeholder="${escE(f.placeholder)}"></label>`)
      + `<button type="button" class="cm-btn cm-btn-primary" data-ex-lookup-btn>${escE(x.actionLabel)}</button><p class="cb-small" data-ex-status role="status">雙驗證通過才顯示訂單，不洩漏他人資料</p></section>` }/*ENTRY-END*/;
