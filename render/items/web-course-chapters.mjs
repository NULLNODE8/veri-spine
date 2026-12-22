// VERI render item web:course-chapters（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'course-chapters';
export const entry =
/*ENTRY-BEGIN*/{
    label: '課程章節', variants: ['standard', 'compact'], slots: ['title', 'note', 'chapters'],
    defaults: { title: '課程章節', note: '依序完成章節；鎖定章節需完成前置內容後開放。', chapters: [
      { title: '骨架先行', category: '基礎', lessons: 4, duration: '45 分鐘', level: 'beginner', status: 'done', summary: '先定版面與插槽，再填內容。' },
      { title: '節點圖與動效預算', category: '動效', lessons: 6, duration: '1.5 小時', level: 'intermediate', status: 'open', summary: '拉線加效果，強弱預算不過就擋。' },
      { title: 'CLI 讓 agent 接手', category: '工具', lessons: 5, duration: '1 小時', level: 'intermediate', status: 'locked', summary: 'registry 指向、batch 交易與 doctor。' },
      { title: '出貨檢查', category: '實作', lessons: 3, duration: '40 分鐘', level: 'all', status: 'coming', summary: 'QA 量測與成品截圖判品味。' }] },
    render: (s, x) => {
      const LV = { beginner: '入門', intermediate: '進階', advanced: '高階', all: '全程度' };
      const ST = { done: '已完成', open: '進行中', locked: '已鎖定', coming: '即將推出' };
      return `<section class="sec course" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<ol class="chapter-list">${list(x.chapters, (c, i) => `<li class="chapter-item is-${esc(c.status || 'open')}">`
            + `<span class="chapter-num" aria-hidden="true">${c.status === 'done' ? '✓' : String(i + 1).padStart(2, '0')}</span>`
            + `<div class="chapter-body"><h3>${esc(c.title)}<span class="chapter-status">${esc(ST[c.status] ?? c.status ?? '')}</span></h3>`
            + (c.summary ? `<p>${esc(c.summary)}</p>` : '')
            + `<p class="chapter-meta">${[c.category, LV[c.level] ?? c.level, c.lessons ? c.lessons + ' 堂' : '', c.duration].filter(Boolean).map(esc).join('・')}</p>`
            + `</div></li>`)}</ol></section>`;
    }
  }/*ENTRY-END*/;
