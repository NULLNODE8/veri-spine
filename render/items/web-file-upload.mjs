// VERI render item web:file-upload（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'file-upload';
export const entry =
/*ENTRY-BEGIN*/{
    label: '檔案上傳', variants: ['standard', 'compact'],
    slots: ['title', 'note', 'accept', 'maxMb', 'maxFiles', 'endpoint'],
    defaults: {"accept":".pdf,.png,.jpg","endpoint":"","maxFiles":5,"maxMb":10,"note":"示範上傳：未設 endpoint 時只在本機預覽，不會傳送到任何地方。拍下瑕疵處與吊牌各一張，客服判斷最快。","title":"上傳退換貨照片"},
    render: (s, x) => `<section class="sec upload-sec" id="${s.id}" data-wfs-upload data-endpoint="${esc(x.endpoint || '')}" data-max-mb="${Number(x.maxMb ?? 10)}" data-max-files="${Number(x.maxFiles ?? 5)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<label class="upload-drop"><span class="upload-drop-title">選擇或拖放檔案</span>`
      + `<span class="upload-drop-hint">接受 ${esc(x.accept)}，單檔上限 ${Number(x.maxMb ?? 10)} MB，最多 ${Number(x.maxFiles ?? 5)} 個</span>`
      + `<input class="upload-input" type="file" accept="${esc(x.accept)}" multiple></label>`
      + `<ul class="upload-list"></ul><p class="empty upload-empty">尚未選擇檔案。</p>`
      + `<p class="upload-bar"><button type="button" class="cta cta-inline upload-submit" disabled>開始上傳</button>`
      + `<span class="upload-status note" role="status" aria-live="polite">${x.endpoint ? '' : '示範模式：不會真的上傳。'}</span></p></section>`
  }/*ENTRY-END*/;
