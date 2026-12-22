// VERI render item web:work-detail（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'work-detail';
export const entry =
/*ENTRY-BEGIN*/{
    label: '案例詳情', slots: ['title', 'category', 'date', 'summary', 'image', 'imageAlt', 'backHref', 'backText', 'toc', 'blocks'],
    defaults: {"backHref":"works.html","backText":"← 回案例列表","blocks":[{"anchor":"sec-1","text":"背景","type":"h"},{"anchor":"","text":"原本客人要在私訊裡報品項、數量與匯款末五碼，organizer逐筆抄進試算表，一團要花兩個晚上對帳。","type":"p"},{"anchor":"sec-2","text":"做法","type":"h"},{"anchor":"","text":"group-buy頁只留三步：選數量、看合計、填末五碼送單。價格由後端依菜單重算，訂單待核銷才成立，避免改價與重複送單。","type":"p"},{"anchor":"sec-3","text":"結果","type":"h"},{"anchor":"","text":"上線後第一團 86 筆訂單，私訊詢問從每天約 40 則降到 18 則；對帳時間從兩個晚上縮到一小時內。以上數字為示範值。","type":"p"}],"category":"網站","date":"2026-11-02","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 960 540'><rect width='960' height='540' fill='%23DCE8DF'/><rect x='120' y='80' width='720' height='380' rx='22' fill='%23FFFFFF'/><rect x='175' y='135' width='380' height='36' rx='18' fill='%232F5D50'/><rect x='175' y='215' width='610' height='22' rx='11' fill='%23B9CFC2'/><rect x='175' y='260' width='520' height='22' rx='11' fill='%23B9CFC2'/><rect x='175' y='335' width='220' height='58' rx='29' fill='%23B7791F'/></svg>","imageAlt":"青禾選物group-buy頁改版示範主圖","summary":"把下單流程縮到三步，客人自己填末五碼，organizer只要核銷，私訊量少一半。（示範案例）","title":"青禾選物：group-buy頁改版","toc":[{"anchor":"sec-1","label":"背景"},{"anchor":"sec-2","label":"做法"},{"anchor":"sec-3","label":"結果"}]},
    render: (s, x) => `<article class="sec work-detail" id="${s.id}">`
      + (x.backHref ? `<p class="work-back"><a href="${esc(x.backHref)}">${esc(x.backText || '← 回列表')}</a></p>` : '')
      + `<p class="post-meta"><span class="work-tag">${esc(x.category)}</span><time>${esc(x.date)}</time></p>`
      + `<h1>${esc(x.title)}</h1><p class="work-summary">${esc(x.summary)}</p>`
      + (x.image ? `<figure class="img-fig"><img class="hero-img" src="${esc(x.image)}" alt="${esc(x.imageAlt || x.title)}"></figure>` : '')
      + ((x.toc ?? []).length > 1 ? `<nav class="article-toc" aria-label="目錄"><b>目錄</b>${list(x.toc, t => `<a href="#${esc(t.anchor)}">${esc(t.label)}</a>`)}</nav>` : '')
      + list(x.blocks, b => b.type === 'h' ? `<h2 id="${esc(b.anchor)}">${esc(b.text)}</h2>` : `<p>${esc(b.text)}</p>`)
      + `</article>`
  }/*ENTRY-END*/;
