// VERI render item web:team-members（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'team-members';
export const entry =
/*ENTRY-BEGIN*/{
    label: '團隊成員', slots: ['title', 'note', 'members'],
    defaults: {"members":[{"bio":"十年網站與品牌專案經驗，負責整體方向、需求訪談與最後判斷。","category":"核心","linkUrl":"","name":"林小安","photo":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='%23DCE8DF'/><circle cx='200' cy='155' r='72' fill='%232F5D50'/><path d='M70 400c18-82 70-118 130-118s112 36 130 118z' fill='%231E3A32'/></svg>","photoAlt":"林小安的示範頭像插圖","role":"主理人／產品"},{"bio":"專注版面、字級與留白，先定骨架比例再談裝飾。","category":"核心","linkUrl":"","name":"陳大同","photo":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='%23F2E3C9'/><circle cx='200' cy='155' r='72' fill='%23B7791F'/><path d='M70 400c18-82 70-118 130-118s112 36 130 118z' fill='%236B4A12'/></svg>","photoAlt":"陳大同的示範頭像插圖","role":"視覺設計"},{"bio":"把設計做成能用的東西，重視效能預算與鍵盤操作。","category":"核心","linkUrl":"","name":"高志遠","photo":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='%23D9E2EC'/><circle cx='200' cy='155' r='72' fill='%23334E68'/><path d='M70 400c18-82 70-118 130-118s112 36 130 118z' fill='%231B2A3A'/></svg>","photoAlt":"高志遠的示範頭像插圖","role":"前端工程"},{"bio":"把服務流程寫成客人看得懂的話，負責案例與電子報。","category":"夥伴","linkUrl":"","name":"周以晴","photo":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='%23F6D9D2'/><circle cx='200' cy='155' r='72' fill='%23A65344'/><path d='M70 400c18-82 70-118 130-118s112 36 130 118z' fill='%236E352A'/></svg>","photoAlt":"周以晴的示範頭像插圖","role":"內容企劃"}],"note":"以下為示範團隊資料，出貨前換成真實成員與照片。","title":"認識團隊"},
    render: (s, x) => `<section class="sec team" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="member-grid">${list(x.members, m => `<article class="member">`
        + (m.photo ? `<img class="member-photo" src="${esc(m.photo)}" alt="${esc(m.photoAlt || m.name)}">`
                   : `<div class="member-initial" aria-hidden="true">${esc(String(m.name || '?').trim().slice(0, 1))}</div>`)
        + `<h3>${esc(m.name)}</h3><p class="member-role">${esc(m.role)}</p>`
        + (m.bio ? `<p class="member-bio">${esc(m.bio)}</p>` : '')
        + (m.linkUrl ? `<p><a class="member-link" href="${esc(m.linkUrl)}" target="_blank" rel="noopener noreferrer">個人頁</a></p>` : '')
        + `</article>`)}</div></section>`
  }/*ENTRY-END*/;
