// VERI render item web:lucky-draw（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'lucky-draw';
export const entry =
/*ENTRY-BEGIN*/{
    label: '抽獎轉盤示範', variants: ['standard', 'compact'], slots: ['title', 'note', 'cta', 'disclaimer', 'prizes'],
    defaults: { title: '抽獎示範', note: '按下按鈕在本機示範抽選，不會真的發獎。', cta: '開始示範抽獎',
      disclaimer: '示範機率依權重計算；正式活動須另設後端抽選、獎項庫存與得獎通知，不可只靠前端。',
      prizes: [
        { label: '9 折券', weight: 50, note: '示範獎項' },
        { label: '免運券', weight: 30, note: '示範獎項' },
        { label: '折 NT$200', weight: 15, note: '示範獎項' },
        { label: '大獎示範', weight: 5, note: '示範獎項' }] },
    render: (s, x) => {
      const total = (x.prizes ?? []).reduce((a, p) => a + (Number(p.weight) || 0), 0);
      return `<section class="sec draw" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<ol class="draw-prizes">${list(x.prizes, p => {
            const pct = total ? (Number(p.weight) / total * 100) : 0;
            return `<li class="draw-prize" data-weight="${Number(p.weight) || 0}"><span>${esc(p.label)}${p.note ? `<small>${esc(p.note)}</small>` : ''}</span><b>示範機率 ${pct.toFixed(pct % 1 ? 1 : 0)}%</b></li>`;
          })}</ol>`
        + `<p><button type="button" class="cta cta-inline" data-wfs-draw>${esc(x.cta)}</button></p>`
        + `<p class="draw-result" role="status" aria-live="polite" hidden></p>`
        + (x.disclaimer ? `<p class="note draw-disclaimer">${esc(x.disclaimer)}</p>` : '')
        + `</section>`;
    }
  }/*ENTRY-END*/;
