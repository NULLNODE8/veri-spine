// VERI render item web:data-table（來源 skeletons-common.mjs，entry 原文逐字，勿手改 marker 間）
import { escC, listC, cellsC } from '../helpers-common.mjs';
export const id = 'data-table';
export const entry =
/*ENTRY-BEGIN*/{
    label: '資料表', slots: ['title', 'columns', 'rows'],
    defaults: { title: '庫存總覽（示範）', columns: '品項|價格|庫存',
      rows: [{ cells: '湖青帆布袋|680|24' }, { cells: '陶土馬克杯|420|0' },
        { cells: '羊毛混紡襪|260|58' }, { cells: '原木砧板|540|9' }, { cells: '森林綠輕量外套|1480|12' }] },
    render: (s, x) => {
      const cols = cellsC(x.columns);
      return `<section class="sec cb-root cb-table-sec" id="${s.id}"><h2>${escC(x.title)}</h2>`
        + `<div class="cb-table-wrap"><table class="cb-table" data-cb-table><thead><tr>`
        + listC(cols, (c, i) => `<th><button type="button" class="cb-sort" data-cb-sort="${i}">${escC(c)} ↕</button></th>`)
        + `</tr></thead><tbody>`
        + listC(x.rows, r => `<tr>${listC(cellsC(r.cells), c => `<td>${escC(c)}</td>`)}</tr>`)
        + `</tbody></table></div><p class="cb-small">點欄名排序（示範資料）</p></section>`;
    }
  }/*ENTRY-END*/;
