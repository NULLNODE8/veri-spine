// VERI render item web:download-list（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'download-list';
export const entry =
/*ENTRY-BEGIN*/{
    label: '檔案下載清單', variants: ['standard', 'compact'], slots: ['title', 'note', 'files'],
    defaults: {"files":[{"category":"文件","format":"PDF","name":"骨架庫使用手冊","note":"98 支骨架插槽總表","size":"2.4 MB","updated":"2026-12-21","url":"https://example.com/manual.pdf"},{"category":"範本","format":"ZIP","name":"範本專案包","note":"六個範本 project.json","size":"18 MB","updated":"2026-12-19","url":"https://example.com/templates.zip"},{"category":"文件","format":"XLSX","name":"方案價格表","note":"基本免費、進階 NT$299/月、團隊 NT$899/月","size":"96 KB","updated":"2026-12-15","url":"https://example.com/prices.xlsx"},{"category":"素材","format":"ZIP","name":"品牌素材","note":"含 logo 與使用規範","size":"42 MB","updated":"2026-12-10","url":"https://example.com/brand.zip"}],"note":"檔案連結為示範網址，出貨前換成真實檔案並核對大小與更新日期。","title":"檔案下載"},
    render: (s, x) => `<section class="sec downloads" id="${s.id}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + ((x.files ?? []).length
        ? `<ul class="download-list">${list(x.files, f => `<li class="download-item">`
            + `<span class="download-format" aria-hidden="true">${esc(f.format)}</span>`
            + `<div class="download-body"><h3>${esc(f.name)}</h3>`
            + `<p class="download-meta">${[f.category, f.size, f.updated ? '更新 ' + f.updated : '', f.note].filter(Boolean).map(esc).join('・')}</p></div>`
            + `<a class="download-link" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" aria-label="下載 ${esc(f.name)}（${esc(f.format)}，${esc(f.size)}）">下載</a>`
            + `</li>`)}</ul>`
        : `<p class="empty">目前沒有可下載的檔案。</p>`)
      + `</section>`
  }/*ENTRY-END*/;
