// VERI render item web:commerce-last5-verify（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'commerce-last5-verify';
export const entry =
/*ENTRY-BEGIN*/{ label: '末五碼核銷', slots: ['title', 'hint', 'actionLabel'],
    defaults: { title: '付款末五碼核銷', hint: '輸入轉帳帳號末五碼，organizer核對後成立訂單', actionLabel: '送出核銷' },
    render: (s, x) => headE(s, 'ex-verify', x.title) + `<p class="cb-small">${escE(x.hint)}</p><div class="ex-row"><input class="cm-input" data-ex-last5 inputmode="numeric" maxlength="5" placeholder="12345" aria-label="末五碼"><button type="button" class="cm-btn cm-btn-primary" data-ex-verify>${escE(x.actionLabel)}</button></div><p class="cb-small" data-ex-status role="status"></p></section>` }/*ENTRY-END*/;
