// VERI render item web:faq-list（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'faq-list';
export const entry =
/*ENTRY-BEGIN*/{
    label: '問答清單', slots: ['title', 'faqs'],
    defaults: {"faqs":[{"a":"下單後匯款，再回訂單頁填匯款帳號末五碼；我們核銷完成後訂單才成立，會寄通知信。","q":"怎麼付款？"},{"a":"group-buy截止（12/28 23:59）前都可以取消並全額退款；截止後已向工坊下訂，只能協助轉讓。","q":"可以取消嗎？"},{"a":"單筆滿 NT$1,500 免運，未滿運費 NT$80；離島另計，下單頁會先顯示總額。","q":"運費怎麼算？"},{"a":"到貨 7 天內拍照私訊我們，確認是瑕疵就免費換新或退款，來回運費我們出。","q":"收到瑕疵品怎麼辦？"},{"a":"有，電子發票寄到你的信箱；需要統編請在下單備註填寫。","q":"有開發票嗎？"}],"title":"常見問題"},
    render: (s, x) => `<section class="sec faq" id="${s.id}"><h2>${esc(x.title)}</h2>${list(x.faqs, (f, i) => `<details class="faq-item" id="${s.id}-q${i + 1}"><summary>${esc(f.q)}<a class="faq-anchor" href="#${s.id}-q${i + 1}" aria-label="連結到此問題：${esc(f.q)}">#</a></summary><p>${esc(f.a)}</p></details>`)}</section>`
  }/*ENTRY-END*/;
