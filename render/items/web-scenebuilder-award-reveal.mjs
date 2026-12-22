// VERI render item web:scenebuilder-award-reveal（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'scenebuilder-award-reveal';
export const entry =
/*ENTRY-BEGIN*/{ label: '獎項揭曉卡', slots: ['kicker', 'title', 'body', 'actionLabel'],
    defaults: { kicker: '年度獎項（範例）', title: '最佳循環播放獎', body: '同一首歌聽了最多次，實至名歸。', actionLabel: '揭曉' },
    render: (s, x) => headE(s, 'ex-award', x.title) + `<p class="cm-tag">${escE(x.kicker)}</p><p data-ex-award-body hidden>${escE(x.body)}</p><button type="button" class="cm-btn cm-btn-primary" data-ex-reveal aria-expanded="false">${escE(x.actionLabel)}</button></section>` }/*ENTRY-END*/;
