// VERI render item web:pomodoro-timer（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'pomodoro-timer';
export const entry =
/*ENTRY-BEGIN*/{
    label: '番茄鐘計時', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'taskLabel', 'focusMin', 'breakMin', 'longBreakMin', 'cycles'],
    defaults: { title: '番茄鐘', note: '計時只在按下開始後運作，暫停或重置即停；不送出資料。',
      taskLabel: '專注一件事', focusMin: 25, breakMin: 5, longBreakMin: 15, cycles: 4 },
    render: (s, x) => `<section class="sec pomodoro" id="${s.id}" data-wfs-pomodoro`
      + ` data-focus="${Number(x.focusMin)}" data-break="${Number(x.breakMin)}" data-long="${Number(x.longBreakMin)}" data-cycles="${Number(x.cycles)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="pomo-task">${esc(x.taskLabel)}</p>`
      + `<p class="pomo-phase" role="status" aria-live="polite">準備開始・第 1 / ${Number(x.cycles)} 輪專注</p>`
      + `<p class="pomo-clock" aria-label="剩餘時間">${String(Number(x.focusMin)).padStart(2, '0')}:00</p>`
      + `<div class="pomo-bar" aria-hidden="true"><i></i></div>`
      + `<p class="pomo-actions"><button type="button" class="cta cta-inline pomo-start">開始專注</button>`
      + `<button type="button" class="pomo-pause" disabled>暫停</button>`
      + `<button type="button" class="pomo-reset">重置</button></p>`
      + `<p class="pomo-meta">專注 ${Number(x.focusMin)} 分・休息 ${Number(x.breakMin)} 分・長休息 ${Number(x.longBreakMin)} 分・共 ${Number(x.cycles)} 輪</p></section>`
  }/*ENTRY-END*/;
