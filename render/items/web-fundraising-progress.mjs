// VERI render item web:fundraising-progress（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'fundraising-progress';
export const entry =
/*ENTRY-BEGIN*/{
    label: '募資進度條', variants: ['standard', 'dark'],
    slots: ['title', 'body', 'goal', 'raised', 'supporters', 'deadline', 'cta', 'linkPage', 'note', 'milestones'],
    defaults: { title: '募資進度', body: '把工具做成大家都能用的版本，達標就公開完整骨架庫。',
      goal: 300000, raised: 186500, supporters: 412, deadline: '2027-01-31',
      cta: '支持這個計畫', linkPage: '', note: '金額為示範值，出貨前換成真實數字並標更新日期。',
      milestones: [
        { amount: 100000, label: '骨架庫公開' },
        { amount: 200000, label: 'CLI 文件與範本包' },
        { amount: 300000, label: '社群骨架徵集' }] },
    render: (s, x) => {
      const goal = Number(x.goal) || 0, raised = Number(x.raised) || 0;
      const pct = goal ? Math.round(raised / goal * 100) : 0;
      const bar = goal ? Math.min(1, raised / goal) : 0;
      const reached = goal > 0 && raised >= goal;
      return `<section class="sec fundraising" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.body ? `<p class="fund-body">${esc(x.body)}</p>` : '')
        + `<p class="fund-amount"><b>${money(raised)}</b><span>目標 ${money(goal)}・已達 ${pct}%${reached ? '・已達標' : ''}</span></p>`
        + `<div class="fund-track" role="progressbar" aria-label="募資進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100, pct)}"><i style="clip-path:inset(0 ${(100-bar*100).toFixed(1)}% 0 0)"></i><b class="fund-dot" style="left:${(bar*100).toFixed(1)}%" aria-hidden="true"></b></div>`
        + `<ul class="fund-meta">`
        + (Number(x.supporters) > 0 ? `<li><b>${Number(x.supporters).toLocaleString('zh-TW')}</b> 位支持者</li>` : '')
        + (goal > raised ? `<li>還差 <b>${money(goal - raised)}</b></li>` : '')
        + (x.deadline ? `<li>截止 <time datetime="${esc(x.deadline)}">${esc(x.deadline)}</time></li>` : '')
        + `</ul>`
        + ((x.milestones ?? []).length ? `<ol class="fund-miles">${(() => { const next = (x.milestones ?? []).findIndex(m => raised < Number(m.amount));
            return list(x.milestones, (m, i) => { const hit = raised >= Number(m.amount), isNext = i === next;
              return `<li class="${hit ? 'is-hit' : isNext ? 'is-next' : 'is-todo'}"><span class="fund-node" aria-hidden="true">${hit ? '✓' : ''}</span><span class="fund-amt">${money(m.amount)}</span><span class="fund-label">${esc(m.label)}</span><b>${hit ? '已達成' : isNext ? '下一站' : '未達'}</b></li>`; }); })()}</ol>` : '')
        + (x.cta ? (x.linkPage
            ? `<p><a class="cta cta-inline" href="${esc(x.linkPage)}.html">${esc(x.cta)}</a></p>`
            : `<p><button type="button" class="cta cta-inline" disabled aria-disabled="true">${esc(x.cta)}（連結未設定）</button></p>`) : '')
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `</section>`;
    }
  }/*ENTRY-END*/;
