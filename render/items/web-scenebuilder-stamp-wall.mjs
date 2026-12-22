// VERI render item web:scenebuilder-stamp-wall（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'scenebuilder-stamp-wall';
export const entry =
/*ENTRY-BEGIN*/{ label: '封面郵票牆', slots: ['title', 'stamps'],
    defaults: { title: '封面郵票牆（範例）', stamps: [{ label: '一月' }, { label: '二月' }, { label: '三月' }, { label: '四月' }, { label: '五月' }, { label: '六月' }] },
    render: (s, x) => headE(s, 'ex-stamps', x.title) + `<div class="ex-stamp-grid">${listE(x.stamps, t => `<div class="ex-stamp">${escE(t.label)}</div>`)}</div></section>` }/*ENTRY-END*/;
