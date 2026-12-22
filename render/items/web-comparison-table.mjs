// VERI render item web:comparison-table（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'comparison-table';
export const entry =
/*ENTRY-BEGIN*/{
    label: '方案比較表', slots: ['title', 'note', 'columns', 'rows'],
    defaults: {"columns":[{"cta":"免費開始","featured":"no","linkPage":"","name":"基本","note":"免費"},{"cta":"選進階","featured":"yes","linkPage":"","name":"進階","note":"NT$299/月"},{"cta":"選團隊","featured":"no","linkPage":"","name":"團隊","note":"NT$899/月"}],"note":"✓ 有、— 沒有；文字格直接寫差異。價格為示範值，出貨前核對。","rows":[{"feature":"區塊骨架","values":"24 種|全部 98 種|全部 98 種"},{"feature":"多頁與多語","values":"—|✓|✓"},{"feature":"元件同步","values":"—|—|✓"},{"feature":"表單 endpoint","values":"1 個|5 個|不限"},{"feature":"出貨 QA 量測","values":"—|✓|✓"},{"feature":"支援","values":"社群|信箱|優先"}],"title":"方案比較"},
    render: (s, x) => {
      const cols = x.columns ?? [];
      const cell = v => {
        const t = String(v ?? '').trim();
        if (t === '✓') return '<span class="cmp-yes" role="img" aria-label="有">✓</span>';
        if (t === '—' || t === '-' || t === '') return '<span class="cmp-no" role="img" aria-label="沒有">—</span>';
        return esc(t);
      };
      return `<section class="sec comparison" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<div class="cmp-wrap" tabindex="0" aria-label="${esc(x.title)}（可橫向捲動）"><table class="cmp-table"><thead><tr>`
        + `<th scope="col" class="cmp-first">功能</th>`
        + cols.map(c => `<th scope="col"${c.featured === 'yes' ? ' class="is-featured"' : ''}>${esc(c.name)}${c.note ? `<small>${esc(c.note)}</small>` : ''}${c.featured === 'yes' ? '<span class="cmp-badge">推薦</span>' : ''}</th>`).join('')
        + `</tr></thead><tbody>`
        + list(x.rows, r => {
            const vals = String(r.values ?? '').split('|');
            return `<tr><th scope="row" class="cmp-first">${esc(r.feature)}</th>`
              + cols.map((c, i) => `<td${c.featured === 'yes' ? ' class="is-featured"' : ''}>${cell(vals[i])}</td>`).join('')
              + `</tr>`;
          })
        + (cols.some(c => c.cta) ? `<tr><th scope="row" class="cmp-first"></th>`
            + cols.map(c => `<td${c.featured === 'yes' ? ' class="is-featured"' : ''}>`
              + (c.cta ? (c.linkPage ? `<a class="cta cta-inline" href="${esc(c.linkPage)}.html">${esc(c.cta)}</a>`
                                     : `<button type="button" class="cta cta-inline">${esc(c.cta)}</button>`) : '')
              + `</td>`).join('') + `</tr>` : '')
        + `</tbody></table></div></section>`;
    }
  }/*ENTRY-END*/;
