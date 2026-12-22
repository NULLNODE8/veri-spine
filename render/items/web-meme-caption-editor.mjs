// VERI render item web:meme-caption-editor（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'meme-caption-editor';
export const entry =
/*ENTRY-BEGIN*/{ label: '字幕編輯', slots: ['title', 'text', 'maxChars'],
    defaults: { title: '梗圖字幕', text: '這也太好笑了吧', maxChars: 60 },
    render: (s, x) => headE(s, 'ex-caption', x.title) + `<textarea class="cm-input ex-textarea" data-ex-caption maxlength="${Number(x.maxChars) || 60}" aria-label="字幕文字">${escE(x.text)}</textarea><p class="cb-small"><span data-ex-count>${String(x.text ?? '').length}</span>／${Number(x.maxChars) || 60} 字</p></section>` }/*ENTRY-END*/;
