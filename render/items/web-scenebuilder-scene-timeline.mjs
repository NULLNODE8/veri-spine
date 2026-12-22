// VERI render item web:scenebuilder-scene-timeline（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'scenebuilder-scene-timeline';
export const entry =
/*ENTRY-BEGIN*/{ label: '場景時間軸', slots: ['title', 'scenes'],
    defaults: { title: '場景時間軸（範例）', scenes: [{ label: '開場', sec: 15 }, { label: '一月', sec: 15 }, { label: '二月', sec: 15 }, { label: '結尾', sec: 15 }] },
    render: (s, x) => headE(s, 'ex-timeline', x.title) + listE(x.scenes, (t, i) => `<div class="ex-scene"><span class="cm-tag">${i + 1}</span><b>${escE(t.label)}</b><span class="cb-small">${Number(t.sec) || 0} 秒</span></div>`)
      + `<p class="cb-small">共 ${(x.scenes ?? []).length} 幕、${(x.scenes ?? []).reduce((a, t) => a + (Number(t.sec) || 0), 0)} 秒</p></section>` }/*ENTRY-END*/;
