// VERI render item web:meme-style-presets（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'meme-style-presets';
export const entry =
/*ENTRY-BEGIN*/{ label: '風格預設列', slots: ['title', 'presets'],
    defaults: { title: '選風格', presets: [{ label: '經典' }, { label: '粗體描邊' }, { label: '手寫' }, { label: '霓虹' }] },
    render: (s, x) => headE(s, 'ex-styles', x.title) + `<div class="ex-row">${listE(x.presets, (t, i) => `<button type="button" class="cm-btn" data-ex-pick aria-pressed="${i === 0}">${escE(t.label)}</button>`)}</div><p class="cb-small" data-ex-status role="status"></p></section>` }/*ENTRY-END*/;
