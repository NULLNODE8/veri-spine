// VERI render item web:video-embed（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'video-embed';
export const entry =
/*ENTRY-BEGIN*/{
    label: '影片（點擊才載入）', slots: ['title', 'source', 'youtube', 'videoUrl', 'poster', 'posterAlt', 'captionsUrl', 'captionsLabel', 'note', 'transcript'],
    defaults: {"captionsLabel":"中文字幕","captionsUrl":"","note":"點擊播放才載入影片，不預先連線追蹤。影片網址為示範值，出貨前換成真實檔案。","poster":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 1280 720%27><rect width=%271280%27 height=%27720%27 fill=%27%231E3329%27/><circle cx=%27640%27 cy=%27340%27 r=%27150%27 fill=%27%23C65D3B%27/><circle cx=%27640%27 cy=%27340%27 r=%2796%27 fill=%27%23EFE7D8%27/><rect x=%270%27 y=%27620%27 width=%271280%27 height=%27100%27 fill=%27%232F4F3E%27/></svg>","posterAlt":"陶杯上釉影片封面示意插圖","source":"file","title":"工坊日常：陶杯上釉","transcript":"師傅把素坯浸入霧面釉桶，停三秒後提起，輕輕甩掉多餘釉液，再放到架上陰乾。旁白說明：釉層太厚燒出來會流釉，太薄則露出坯色，浸釉時間就是手感功夫。","videoUrl":"https://example.com/video.mp4","youtube":""},
    render: (s, x) => {
      const yt = youtubeIdOf(x.youtube);
      const kind = x.source === 'youtube' ? 'youtube' : 'file';
      return `<section class="sec video-sec" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + `<div class="video-frame">`
        + `<button type="button" class="video-facade" data-wfs-video data-kind="${kind}" data-yt="${esc(yt)}"`
        + ` data-media-url="${esc(x.videoUrl || '')}" data-captions-url="${esc(x.captionsUrl || '')}"`
        + ` data-captions-label="${esc(x.captionsLabel || '字幕')}" data-title="${esc(x.title)}"`
        + ` aria-label="播放影片：${esc(x.title)}（點擊才載入）">`
        + (x.poster ? `<img class="video-poster" src="${esc(x.poster)}" alt="${esc(x.posterAlt)}">` : '')
        + `<span class="video-play" aria-hidden="true">▶</span>`
        + `<span class="video-facade-note">${kind === 'youtube' ? 'YouTube 隱私模式・點擊才載入' : '點擊才載入影片'}</span>`
        + `</button></div>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + (x.transcript ? `<details class="transcript"><summary>逐字稿（無障礙替代）</summary><p>${esc(x.transcript)}</p></details>` : '')
        + `</section>`;
    }
  }/*ENTRY-END*/;
