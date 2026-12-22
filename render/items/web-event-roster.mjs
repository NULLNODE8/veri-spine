// VERI render item web:event-roster（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'event-roster';
export const entry =
/*ENTRY-BEGIN*/{
    label: '活動報名名單', variants: ['standard', 'compact'], slots: ['title', 'note', 'capacity', 'attendees'],
    defaults: {"attendees":[{"category":"工作坊","name":"阿哲","note":"兩人同行，共用一台筆電","partySize":2,"status":"registered"},{"category":"工作坊","name":"小葵","note":"需要無障礙座位","partySize":1,"status":"registered"},{"category":"講座","name":"Mina","note":"候補第 1 位，有位子以信箱通知","partySize":1,"status":"waitlist"},{"category":"講座","name":"阿宏","note":"12/20 取消，名額已釋出","partySize":1,"status":"cancelled"},{"category":"工作坊","name":"許雅婷","note":"自備筆電","partySize":1,"status":"registered"},{"category":"講座","name":"鄭文凱","note":"三人團體報名","partySize":3,"status":"registered"}],"capacity":30,"note":"名單為示範資料；正式公布前確認參加者同意公開姓名或改用暱稱。","title":"工作坊報名名單"},
    render: (s, x) => {
      const cap = Number(x.capacity) || 0;
      const sum = st => (x.attendees ?? []).filter(a => a.status === st)
        .reduce((n, a) => n + (Number(a.partySize) || 0), 0);
      const reg = sum('registered'), wait = sum('waitlist');
      const ST = { registered: '已報名', waitlist: '候補', cancelled: '已取消' };
      return `<section class="sec roster" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<p class="roster-summary"><span>名額 <b>${cap}</b></span><span>已報名 <b>${reg}</b></span>`
        + `<span>剩餘 <b>${Math.max(0, cap - reg)}</b></span>${wait ? `<span>候補 <b>${wait}</b></span>` : ''}`
        + `${cap && reg >= cap ? '<span class="roster-full">已額滿</span>' : ''}</p>`
        + ((x.attendees ?? []).length
          ? `<ul class="roster-list">${list(x.attendees, a => `<li class="roster-item is-${esc(a.status || 'registered')}">`
              + `<span class="roster-name">${esc(a.name)}</span>`
              + `<span class="roster-meta">${[a.category, Number(a.partySize) > 1 ? a.partySize + ' 人' : '', a.note].filter(Boolean).map(esc).join('・')}</span>`
              + `<span class="roster-status">${esc(ST[a.status] ?? a.status ?? '')}</span></li>`)}</ul>`
          : `<p class="empty">目前還沒有報名名單。</p>`)
        + `</section>`;
    }
  }/*ENTRY-END*/;
