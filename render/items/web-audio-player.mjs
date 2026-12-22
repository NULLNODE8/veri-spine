// VERI render item web:audio-player（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'audio-player';
export const entry =
/*ENTRY-BEGIN*/{
    label: '音訊播放清單', slots: ['title', 'note', 'tracks'],
    defaults: {"note":"點曲目才載入音訊。音訊網址為示範值，出貨前換成真實檔案。","title":"山霧週報 Podcast","tracks":[{"artist":"林小安、陳大同","duration":"24:10","title":"第 12 集：年末group-buy幕後，訂單怎麼對","url":"https://example.com/ep12.mp3"},{"artist":"林小安","duration":"31:05","title":"第 11 集：陶杯上釉，師傅的手感功夫","url":"https://example.com/ep11.mp3"},{"artist":"陳大同","duration":"27:42","title":"第 10 集：價格拆給你看之後，客人怎麼說","url":"https://example.com/ep10.mp3"},{"artist":"林小安、高志遠","duration":"35:18","title":"第 9 集：迪化店一年，老街鄰居教的事","url":"https://example.com/ep9.mp3"}]},
    render: (s, x) => `<section class="sec audio-sec" id="${s.id}" data-wfs-audio><h2>${esc(x.title)}</h2>`
      + `<ol class="track-list">${list(x.tracks, (tr, i) => `<li class="track-row">`
        + `<button type="button" class="track-btn" data-wfs-track="${i}" data-media-url="${esc(tr.url)}" aria-label="播放 ${esc(tr.title)}">`
        + `<span class="track-title">${esc(tr.title)}</span>`
        + `<span class="track-meta">${esc(tr.artist || '')}${tr.duration ? '・' + esc(tr.duration) : ''}</span>`
        + `</button></li>`)}</ol>`
      + `<div class="audio-bar"><audio controls preload="none" data-wfs-audio-el aria-label="${esc(x.title)}播放器"></audio>`
      + `<label class="audio-rate">倍速 <select data-wfs-rate aria-label="播放倍速">`
      + `<option value="0.75">0.75×</option><option value="1" selected>1×</option>`
      + `<option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label>`
      + `<output class="audio-time" data-wfs-audio-time role="status">尚未播放</output></div>`
      + `<label class="audio-seek">進度 <input type="range" data-wfs-seek min="0" max="1000" value="0" aria-label="播放進度"></label>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `</section>`
  }/*ENTRY-END*/;
