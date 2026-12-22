// VERI render item web:process-steps（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'process-steps';
export const entry =
/*ENTRY-BEGIN*/{
    label: '步驟流程', variants: ['standard', 'horizontal'], slots: ['title', 'note', 'current', 'steps'],
    defaults: {"current":2,"note":"四個步驟都在手機上完成；訂單核銷成立後才會安排出貨。","steps":[{"body":"在清單選數量，價格與合計即時更新，限量品售完自動鎖定。","meta":"約 1 分鐘","title":"選商品"},{"body":"匯款後填帳號末五碼送單，系統產生訂單編號供查詢。","meta":"核銷用","title":"填末五碼"},{"body":"organizer核對末五碼後訂單成立，未核銷前不計入採購數量。","meta":"1–2 個工作天","title":"等待核銷"},{"body":"出貨後以訊息通知物流編號，可在查單頁看目前狀態。","meta":"出貨當日通知","title":"出貨通知"}],"title":"下單流程"},
    render: (s, x) => {
      const cur = Math.max(0, Math.min((x.steps ?? []).length, Math.round(Number(x.current) || 0)));
      return `<section class="sec process" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<ol class="steps-track">${list(x.steps, (st, i) => {
            const state = i + 1 < cur ? ' is-done' : i + 1 === cur ? ' is-current' : '';
            const mark = i + 1 < cur ? '✓' : String(i + 1);
            return `<li class="step-item${state}"${i + 1 === cur ? ' aria-current="step"' : ''}>`
              + `<span class="step-num" aria-hidden="true">${mark}</span>`
              + `<div class="step-body"><h3>${esc(st.title)}</h3><p>${esc(st.body)}</p>`
              + (st.meta ? `<p class="step-meta">${esc(st.meta)}</p>` : '') + `</div></li>`;
          })}</ol></section>`;
    }
  }/*ENTRY-END*/;
