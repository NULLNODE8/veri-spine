// VERI render item web:related-articles（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'related-articles';
export const entry =
/*ENTRY-BEGIN*/{
    label: '相關文章', variants: ['standard', 'compact'], slots: ['title', 'note', 'items'],
    defaults: {"items":[{"category":"選物方法","date":"2026-12-18","linkPage":"","summary":"16 安士以上才撐得住筆電與水壺，提把垂長量給誰看，一次說清。","title":"帆布袋怎麼挑：厚度、內袋與肩背長度","url":""},{"category":"工藝","date":"2026-12-11","linkPage":"","summary":"出窯不是結束，逐個檢查釉面與把手接縫，沒過關的不打折混賣。","title":"一隻陶杯，從拉坯到上架要過幾關","url":""},{"category":"價格","date":"2026-12-04","linkPage":"","summary":"石灰馬克杯的材料、窯費、工錢、運費各占多少，攤開來算給你看。","title":"價格說得清楚：我們怎麼拆 NT$450","url":""},{"category":"店務","date":"2026-11-27","linkPage":"","summary":"鄰居阿嬤說東西要耐用才有人回來買，這句話成了我們的選物原則。","title":"迪化店開幕一年，老街教我們的事","url":""}],"note":"同一個選物標準寫的三篇：先講材料，再講價格，最後講人。","title":"讀完這篇，接著看"},
    render: (s, x) => `<section class="sec related" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + ((x.items ?? []).length
        ? `<ul class="related-list">${list(x.items, it => {
            const href = it.linkPage ? it.linkPage + '.html' : it.url;
            const inner = `<span class="related-title">${esc(it.title)}</span>`
              + `<span class="related-meta">${[it.category, it.date].filter(Boolean).map(esc).join('・')}</span>`
              + (it.summary ? `<span class="related-summary">${esc(it.summary)}</span>` : '');
            return `<li class="related-card">${href
              ? `<a href="${esc(href)}"${String(href).startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${inner}</a>`
              : inner}</li>`;
          })}</ul>`
        : `<p class="empty">目前沒有相關文章。</p>`)
      + `</section>`
  }/*ENTRY-END*/;
