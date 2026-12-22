// VERI render item web:agenda（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'agenda';
export const entry =
/*ENTRY-BEGIN*/{
    label: '活動議程', slots: ['title', 'note', 'sessions'],
    defaults: {"note":"時間為台北時間（UTC+8），場次異動以現場公告為準；講者為示範名單。","sessions":[{"category":"主場","note":"請提前 15 分鐘報到領名牌","room":"大會堂","speaker":"青禾工作室","status":"open","time":"09:30–10:00","title":"報到與開場"},{"category":"設計","note":"含實作示範，請自備筆電","room":"A 廳","speaker":"林小安","status":"open","time":"10:00–11:00","title":"骨架先行：版面怎麼定"},{"category":"設計","note":"本場已額滿，可現場候補","room":"A 廳","speaker":"陳大同","status":"full","time":"11:10–12:00","title":"節點圖與動效預算"},{"category":"工程","note":"請先安裝 Node.js 20 以上","room":"B 廳","speaker":"高志遠","status":"open","time":"13:30–14:30","title":"CLI 讓 agent 接手"},{"category":"實作","note":"帶自己的專案來現場檢查","room":"B 廳","speaker":"周以晴","status":"open","time":"14:45–15:45","title":"內容填寫與出貨檢查"},{"category":"主場","note":"現場提問與後續社群說明","room":"大會堂","speaker":"林小安、陳大同、高志遠","status":"open","time":"16:00–16:30","title":"綜合座談與結尾"}],"title":"2026 骨架設計工作坊議程"},
    render: (s, x) => `<section class="sec agenda" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<ol class="agenda-list">${list(x.sessions, se => `<li class="agenda-item${se.status === 'cancelled' ? ' is-cancelled' : ''}">`
        + `<time class="agenda-time">${esc(se.time)}</time>`
        + `<div class="agenda-body"><h3>${esc(se.title)}`
        + (se.status === 'full' ? '<span class="agenda-status is-full">額滿</span>'
           : se.status === 'cancelled' ? '<span class="agenda-status is-cancelled">取消</span>' : '')
        + `</h3>`
        + `<p class="agenda-meta">${[se.speaker, se.category, se.room].filter(Boolean).map(esc).join('・')}</p>`
        + (se.note ? `<p class="agenda-note">${esc(se.note)}</p>` : '')
        + `</div></li>`)}</ol></section>`
  }/*ENTRY-END*/;
