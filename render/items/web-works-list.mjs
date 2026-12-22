// VERI render item web:works-list（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'works-list';
export const entry =
/*ENTRY-BEGIN*/{
    label: '案例列表', slots: ['title', 'note', 'works'],
    defaults: {"note":"以下為示範案例，出貨前換成真實專案並確認圖片授權。","title":"精選案例","works":[{"category":"網站","date":"2026-11-02","href":"work-qinghe-group-buy.html","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 420'><rect width='640' height='420' fill='%23DCE8DF'/><rect x='70' y='60' width='500' height='300' rx='18' fill='%23FFFFFF'/><rect x='110' y='105' width='260' height='28' rx='14' fill='%232F5D50'/><rect x='110' y='165' width='420' height='18' rx='9' fill='%23B9CFC2'/><rect x='110' y='205' width='360' height='18' rx='9' fill='%23B9CFC2'/><rect x='110' y='265' width='170' height='48' rx='24' fill='%23B7791F'/></svg>","imageAlt":"青禾選物group-buy頁改版示範畫面","slug":"qinghe-group-buy","summary":"把下單流程縮到三步，客人自己填末五碼，私訊量少一半。","title":"青禾選物：group-buy頁改版"},{"category":"品牌","date":"2026-09-18","href":"work-shanwaishan-catalog.html","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 420'><rect width='640' height='420' fill='%23D9E2EC'/><rect x='90' y='70' width='90' height='280' fill='%23334E68'/><rect x='200' y='70' width='90' height='280' fill='%23627D98'/><rect x='310' y='70' width='90' height='280' fill='%239FB3C8'/><rect x='420' y='70' width='90' height='280' fill='%23B7791F'/></svg>","imageAlt":"山外山書店書目整理示範畫面","slug":"shanwaishan-catalog","summary":"用標籤篩選取代長捲動，找一本書從兩分鐘變二十秒。","title":"山外山書店：作品集整理"},{"category":"電商","date":"2026-07-25","href":"work-riri-subscription.html","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 420'><rect width='640' height='420' fill='%23F2E3C9'/><circle cx='320' cy='190' r='105' fill='%23B7791F'/><circle cx='320' cy='190' r='48' fill='%23FFF3D6'/><rect x='180' y='330' width='280' height='24' rx='12' fill='%236B4A12'/></svg>","imageAlt":"日日咖啡訂閱方案頁示範畫面","slug":"riri-subscription","summary":"月繳年繳一鍵切換，價格與省多少寫在同一行，不用自己算。","title":"日日咖啡：訂閱方案頁"},{"category":"網站","date":"2026-05-12","href":"work-hean-booking.html","image":"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 420'><rect width='640' height='420' fill='%23D7E8EE'/><path d='M0 300c90-55 180-55 270 0s180 55 370 0v120H0z' fill='%232E6E8E'/><rect x='215' y='95' width='210' height='130' fill='%23FFFFFF'/><path d='M190 100 320 35l130 65z' fill='%231D4356'/></svg>","imageAlt":"河岸旅宿房型預訂頁示範畫面","slug":"hean-booking","summary":"房型、價格與取消條件同屏看完，訂房前不用跳三頁。","title":"河岸旅宿：房型預訂"}]},
    render: (s, x) => {
      const works = Array.isArray(x.works) ? x.works : [];
      const phTotal = works.filter(w => !w.image).length;
      let ph = 0;
      return `<section class="sec works" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<div class="work-grid">${list(works, w => `<article class="work-card">`
          + (w.image ? `<img class="work-img" src="${esc(w.image)}" alt="${esc(w.imageAlt || w.title)}">`
                     : placeholderFace({ index: ph++, total: phTotal, label: w.title,
                         year: String(w.date ?? '').slice(0, 4), category: w.category || '', cover: '' })
                         .replace('class="tile-face', 'class="work-cover tile-face'))
          + `<p class="post-meta"><span class="work-tag">${esc(w.category)}</span><time>${esc(w.date)}</time></p>`
          + `<h3>${w.href ? `<a href="${esc(w.href)}">${esc(w.title)}</a>` : esc(w.title)}</h3>`
          + `<p>${esc(w.summary)}</p></article>`)}</div></section>`;
    }
  }/*ENTRY-END*/;
