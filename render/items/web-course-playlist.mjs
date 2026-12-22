// VERI render item web:course-playlist（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'course-playlist';
export const entry =
/*ENTRY-BEGIN*/{
    label: '課程播放清單', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'items'],
    defaults: {"items":[{"category":"入門","detail":"用迪化店真實數字算一次，毛利不到三成不要開。","durationMin":12,"status":"done","title":"開店前先算清楚：租金與毛利"},{"category":"核心","detail":"帆布磅數、車縫、陶杯釉面，三種材料的檢查清單。","durationMin":28,"status":"done","title":"選物標準：耐用怎麼驗"},{"category":"核心","detail":"NT$450 馬克杯的成本拆解實例，透明換回購率。","durationMin":34,"status":"current","title":"價格說得清楚：成本拆給客人看"},{"category":"實作","detail":"挑一件商品寫總覽、規格、配送、退換四段，交作業批改。","durationMin":46,"status":"open","title":"實作：寫一頁商品說明"},{"category":"進階","detail":"完成實作後解鎖，含年末盤點表範本。","durationMin":40,"status":"locked","title":"進階：退貨率與庫存週轉"}],"note":"示範課程：出貨前接真實影片與學習進度來源。目前上到第 3 堂，完成實作才解鎖進階。","title":"選物店經營課・共 5 堂"},
    render: (s, x) => {
      const items = x.items ?? [];
      const done = items.filter(i => i.status === 'done').length;
      const pct = items.length ? Math.round(done / items.length * 100) : 0;
      const cur = items.find(i => i.status === 'current') ?? items.find(i => i.status === 'open') ?? items[0];
      return `<section class="sec playlist-sec" id="${s.id}" data-wfs-playlist>`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="playlist-progress-text">已完成 ${done} / ${items.length} 堂（${pct}%）</p>`
      + `<div class="playlist-bar" role="progressbar" aria-label="課程完成進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="transform:scaleX(${pct / 100})"></i></div>`
      + `<div class="playlist-now" aria-live="polite"><span class="filter-meta">目前播放</span><b class="playlist-now-title">${esc(cur?.title ?? '')}</b>`
      + `<p class="playlist-now-detail">${esc(cur?.detail ?? '')}</p></div>`
      + `<ol class="playlist-list">${list(items, (it, i) =>
          `<li class="lesson-item is-${esc(it.status)}" data-category="${esc(it.category)}" data-search="${esc(it.title + ' ' + it.category)}">`
          + `<button type="button" class="lesson-btn" data-title="${esc(it.title)}" data-detail="${esc(it.detail ?? '')}" aria-pressed="${it === cur ? 'true' : 'false'}"${it.status === 'locked' ? ' disabled' : ''}>`
          + `<span class="lesson-no">${String(i + 1).padStart(2, '0')}</span><span class="lesson-body"><b>${esc(it.title)}</b>`
          + `<span class="filter-meta">${esc(it.category)}・${Number(it.durationMin)} 分鐘</span></span>`
          + `<span class="lesson-state">${{ done: '已完成', current: '播放中', open: '可播放', locked: '未解鎖' }[it.status] ?? esc(it.status)}</span></button></li>`)}</ol>`
      + `<p class="playlist-status note" role="status" aria-live="polite">點選已解鎖的課程切換目前播放（示範不真的播影片）。</p></section>`;
    }
  }/*ENTRY-END*/;
