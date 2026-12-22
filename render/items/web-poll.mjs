// VERI render item web:poll（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'poll';
export const entry =
/*ENTRY-BEGIN*/{
    label: '投票', variants: ['standard', 'compact'],
    slots: ['title', 'question', 'note', 'endpoint', 'cta', 'successMsg', 'errorMsg', 'options'],
    defaults: {"cta":"投下這一票","endpoint":"","errorMsg":"投票送出失敗，請稍後再試一次。","note":"票數為起始示範值；未設 endpoint 時投票只在本機示範、不計入正式結果。","options":[{"label":"線上付款串接","note":"信用卡與行動支付","votes":58},{"label":"超商取貨物流","note":"賣貨便與店到店","votes":41},{"label":"多幣別價格","note":"日圓、韓元換算顯示","votes":23},{"label":"會員點數後台","note":"累積與折抵紀錄","votes":17}],"question":"下一批功能你最想要哪個？","successMsg":"投票已送出，謝謝參與。","title":"下一批先做什麼"},
    render: (s, x) => {
      const total = (x.options ?? []).reduce((a, o) => a + (Number(o.votes) || 0), 0);
      return `<section class="sec poll" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + `<p class="poll-q">${esc(x.question)}</p>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<form class="poll-form" data-wfs-poll data-poll-id="${esc(s.id)}" data-endpoint="${esc(x.endpoint || '')}" data-success="${esc(x.successMsg || '')}" data-error="${esc(x.errorMsg || '')}" naminglidate>`
        + `<fieldset class="poll-options"><legend class="wfs-sr">選擇一個選項</legend>`
        + list(x.options, (o, i) => {
            const v = Number(o.votes) || 0;
            const pct = total ? Math.round(v / total * 100) : 0;
            return `<label class="poll-option"><span class="poll-row">`
              + `<input type="radio" name="choice" value="${esc(o.label)}">`
              + `<span class="poll-label">${esc(o.label)}${o.note ? `<small>${esc(o.note)}</small>` : ''}</span>`
              + `<span class="poll-count" data-poll-count hidden>${v} 票・${pct}%</span></span>`
              + `<span class="poll-bar" data-poll-track hidden aria-hidden="true"><i data-poll-bar style="transform:scaleX(${total ? (v / total).toFixed(3) : 0})"></i></span></label>`;
          })
        + `</fieldset>`
        + `<label class="wfs-hp" aria-hidden="true">請勿填寫<input name="_hp" tabindex="-1" autocomplete="off"></label>`
        + `<button class="cta cta-inline" type="submit">${esc(x.cta)}</button>`
        + `<p class="poll-total" data-poll-total hidden>共 ${total} 票</p>`
        + `<p class="form-status" role="status" aria-live="polite" hidden></p></form></section>`;
    }
  }/*ENTRY-END*/;
