// VERI render item web:meme-sticker-picker（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'meme-sticker-picker';
export const entry =
/*ENTRY-BEGIN*/{ label: '貼紙挑選', slots: ['title', 'stickers'],
    defaults: { title: '選貼紙', stickers: [{ label: '星星' }, { label: '愛心' }, { label: '閃電' }, { label: '雲朵' }, { label: '貓掌' }, { label: '音符' }] },
    render: (s, x) => headE(s, 'ex-stickers', x.title) + `<div class="ex-row">${listE(x.stickers, (t, i) => `<button type="button" class="cm-btn" data-ex-pick aria-pressed="${i === 0}">${escE(t.label)}</button>`)}</div><p class="cb-small" data-ex-status role="status"></p></section>` }/*ENTRY-END*/;
