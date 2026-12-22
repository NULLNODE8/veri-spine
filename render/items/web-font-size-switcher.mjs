// VERI render item web:font-size-switcher（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'font-size-switcher';
export const entry =
/*ENTRY-BEGIN*/{
    label: '字級切換', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'sample', 'defaultSize', 'persist'],
    defaults: {"defaultSize":100,"note":"切換整頁字級大小，選擇只存在本機瀏覽器；放大後版面不破、按鈕不擠。","persist":"yes","sample":"帆布袋耐不耐用，先看布的磅數：16 安士以上才撐得住筆電與水壺。再翻到內側看車縫，針距密、收尾有回針的，背兩年也不容易鬆線。","title":"閱讀字級"},
    render: (s, x) => `<section class="sec fontsize-sec" id="${s.id}" data-wfs-fontsize data-default="${Number(x.defaultSize ?? 100)}" data-persist="${esc(x.persist || 'yes')}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="fontsize-bar" role="group" aria-label="字級大小">`
      + [100, 112, 125].map(v => `<button type="button" class="fontsize-btn" data-size="${v}" aria-pressed="${Number(x.defaultSize ?? 100) === v}">${v === 100 ? '標準' : v === 112 ? '大' : '特大'} ${v}%</button>`).join('')
      + `</p><p class="fontsize-sample">${esc(x.sample)}</p></section>`
  }/*ENTRY-END*/;
