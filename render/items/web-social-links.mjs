// VERI render item web:social-links（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'social-links';
export const entry =
/*ENTRY-BEGIN*/{
    label: '社群連結牆', variants: ['standard', 'compact'], slots: ['title', 'note', 'links'],
    defaults: {"links":[{"handle":"@qinghe.studio","label":"Instagram","platform":"instagram","url":"https://www.instagram.com/qinghe.studio"},{"handle":"@qinghe.studio","label":"Threads","platform":"threads","url":"https://www.threads.net/@qinghe.studio"},{"handle":"青禾工作室","label":"YouTube","platform":"youtube","url":"https://www.youtube.com/@qinghe-studio"},{"handle":"qinghe-studio","label":"GitHub","platform":"github","url":"https://github.com/qinghe-studio"},{"handle":"hello@example.com","label":"電子信箱","platform":"email","url":"mailto:hello@example.com"}],"note":"連結為示範帳號，出貨前換成真實帳號。","title":"追蹤我們"},
    render: (s, x) => {
      const MARK = { instagram: 'IG', threads: 'TH', facebook: 'FB', youtube: 'YT', tiktok: 'TT',
        x: 'X', line: 'LINE', github: 'GH', website: 'WEB', email: '@' };
      return `<section class="sec social" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<ul class="social-wall">${list(x.links, l => `<li><a class="social-card" href="${esc(l.url)}"`
            + (String(l.url).startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : '')
            + `><span class="social-mark" aria-hidden="true">${esc(MARK[l.platform] ?? '•')}</span>`
            + `<span class="social-text"><b>${esc(l.label)}</b>${l.handle ? `<small>${esc(l.handle)}</small>` : ''}</span>`
            + `<span class="social-arrow" aria-hidden="true">↗</span></a></li>`)}</ul></section>`;
    }
  }/*ENTRY-END*/;
