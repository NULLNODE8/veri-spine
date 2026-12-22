// VERI render item web:guestbook-wall（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'guestbook-wall';
export const entry =
/*ENTRY-BEGIN*/{
    label: '留言板 / 回饋牆', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'endpoint', 'cta', 'successMsg', 'errorMsg', 'messages'],
    defaults: {"cta":"送出留言","endpoint":"","errorMsg":"留言送出失敗，請檢查內容或網路後再試一次。","messages":[{"category":"使用心得","date":"2026-12-18","name":"阿哲","reply":"謝謝回饋，下一版會補更多清單骨架。","text":"骨架先行之後，改版面不用再從零猜，速度差很多。"},{"category":"建議","date":"2026-12-19","name":"Mina","reply":"已加入：章節狀態支援完成、開放、鎖定與即將推出。","text":"希望課程章節可以標已完成與鎖定狀態。"},{"category":"使用心得","date":"2026-12-20","name":"老陳","reply":"門禁就是用在這裡，擋下比出貨後修便宜。","text":"門禁擋下我寫錯的價格格式，省了一次出包。"},{"category":"提問","date":"2026-12-21","name":"小葵","reply":"可以先用 data:image 示範圖，出貨前再換真實照片並補 alt。","text":"圖片一定要先上傳圖床嗎？可以先用示範圖看版面嗎？"}],"note":"留言送出後經審核顯示；示範留言請換成真實回饋再出貨。","successMsg":"留言已送出，審核後會顯示在牆上。","title":"留言板"},
    render: (s, x) => `<section class="sec guestbook" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + ((x.messages ?? []).length
        ? `<div class="guest-list">${list(x.messages, m => `<article class="guest-msg">`
            + `<header><b>${esc(m.name)}</b>`
            + (m.category ? `<span class="guest-cat">${esc(m.category)}</span>` : '')
            + (m.date ? `<time datetime="${esc(m.date)}">${esc(m.date)}</time>` : '')
            + `</header><p>${esc(m.text)}</p>`
            + (m.reply ? `<p class="guest-reply"><b>回覆</b>${esc(m.reply)}</p>` : '')
            + `</article>`)}</div>`
        : `<p class="empty">目前還沒有留言，成為第一個留言的人。</p>`)
      + `<form class="guest-form" data-wfs-guestbook data-endpoint="${esc(x.endpoint || '')}" data-success="${esc(x.successMsg || '')}" data-error="${esc(x.errorMsg || '')}" naminglidate>`
      + `<label class="field"><span>暱稱 *</span><input name="name" required maxlength="30" autocomplete="nickname" placeholder="你的暱稱"></label>`
      + `<label class="field"><span>分類</span><input name="category" maxlength="20" placeholder="使用心得 / 建議 / 問題"></label>`
      + `<label class="field guest-wide"><span>留言 *</span><textarea name="message" required maxlength="500" rows="4" placeholder="寫下你的回饋（500 字內）"></textarea></label>`
      + `<label class="wfs-hp" aria-hidden="true">請勿填寫<input name="_hp" tabindex="-1" autocomplete="off"></label>`
      + `<button class="cta cta-inline" type="submit">${esc(x.cta)}</button>`
      + `<p class="form-status" role="status" aria-live="polite" hidden></p></form></section>`
  }/*ENTRY-END*/;
