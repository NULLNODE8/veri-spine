// VERI render item web:calendar-month（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'calendar-month';
export const entry =
/*ENTRY-BEGIN*/{
    label: '月曆事件', variants: ['standard', 'compact'], slots: ['title', 'note', 'year', 'month', 'weekStart', 'events'],
    defaults: {"events":[{"category":"假日","date":"2027-01-01","note":"門市與客服休息一日","status":"holiday","title":"元旦休假"},{"category":"活動","date":"2027-01-09","note":"09:30 報到，大會堂","status":"open","title":"骨架設計工作坊"},{"category":"工作","date":"2027-01-15","note":"新增兩個案例頁","status":"open","title":"作品集更新"},{"category":"工作","date":"2027-01-20","note":"一月號：骨架先行","status":"open","title":"電子報出刊"},{"category":"活動","date":"2027-01-23","note":"名額已滿，開放候補","status":"full","title":"會員專場預購"},{"category":"工作","date":"2027-01-31","note":"23:59 截止（台北時間）","status":"open","title":"募資計畫截止"}],"month":1,"note":"事件為示範資料，出貨前換真實行程。","title":"2027 年 1 月","weekStart":"mon","year":2027},
    render: (s, x) => {
      const year = Number(x.year), month = Number(x.month);
      const first = new Date(Date.UTC(year, month - 1, 1));
      const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
      let lead = first.getUTCDay();
      lead = x.weekStart === 'sun' ? lead : (lead + 6) % 7;
      const heads = x.weekStart === 'sun' ? ['日', '一', '二', '三', '四', '五', '六'] : ['一', '二', '三', '四', '五', '六', '日'];
      const byDate = {};
      for (const e of x.events ?? []) (byDate[e.date] ??= []).push(e);
      const ST = { open: '開放', full: '額滿', cancelled: '取消', holiday: '假日' };
      let cells = '';
      for (let i = 0; i < lead; i++) cells += '<li class="cal-cell is-blank" aria-hidden="true"></li>';
      for (let d = 1; d <= days; d++) {
        const key = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const evs = byDate[key] ?? [];
        cells += `<li class="cal-cell${evs.length ? ' has-event' : ''}"><span class="cal-day">${d}</span>`
          + evs.map(e => `<span class="cal-event is-${esc(e.status || 'open')}">${esc(e.title)}</span>`).join('') + '</li>';
      }
      const sorted = [...(x.events ?? [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
      return `<section class="sec calendar" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<ol class="cal-heads" aria-hidden="true">${heads.map(h => `<li>${h}</li>`).join('')}</ol>`
        + `<ol class="cal-grid" aria-label="${year} 年 ${month} 月月曆">${cells}</ol>`
        + (sorted.length
          ? `<ul class="cal-list">${list(sorted, e => `<li class="calendar-event is-${esc(e.status || 'open')}">`
              + `<span class="cal-date">${esc(e.date)}</span><span class="cal-title">${esc(e.title)}</span>`
              + `<span class="cal-meta">${[e.category, ST[e.status] ?? e.status, e.note].filter(Boolean).map(esc).join('・')}</span></li>`)}</ul>`
          : `<p class="empty">這個月目前沒有事件。</p>`)
        + `</section>`;
    }
  }/*ENTRY-END*/;
