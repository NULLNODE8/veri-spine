// VERI render item web:share-actions（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'share-actions';
export const entry =
/*ENTRY-BEGIN*/{
    label: '分享與收藏', variants: ['standard', 'compact'], slots: ['title', 'note', 'shareTitle', 'shareText', 'shareUrl', 'likeLabel'],
    defaults: {"likeLabel":"收藏這篇","note":"對方會看到標題與一句摘要，就是下面這張預覽；收藏只存在本機瀏覽器，不送出資料。","shareText":"背了兩年的湖青帆布袋還沒鬆線，關鍵在車縫與磅數，這篇一次說清。","shareTitle":"帆布袋怎麼挑：厚度、內袋與肩背長度","shareUrl":"","title":"把這篇分享給挑袋子的人"},
    render: (s, x) => `<section class="sec share" id="${s.id}" data-wfs-share data-share-title="${esc(x.shareTitle)}" data-share-text="${esc(x.shareText)}" data-share-url="${esc(x.shareUrl)}">`
      + `<h2>${esc(x.title)}</h2>` + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<p class="share-actions"><button type="button" class="cta cta-inline share-native">分享</button>`
      + `<button type="button" class="share-copy">複製連結</button>`
      + `<button type="button" class="share-like" aria-pressed="false">${esc(x.likeLabel || '收藏')}</button></p>`
      + `<p class="share-status note" role="status" aria-live="polite"></p></section>`
  }/*ENTRY-END*/;
