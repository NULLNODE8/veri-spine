// VERI render item web:article-body（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'article-body';
export const entry =
/*ENTRY-BEGIN*/{
    label: '文章內文', slots: ['title', 'date', 'minutes', 'toc', 'blocks'],
    defaults: {"blocks":[{"anchor":"sec-1","text":"先看磅數與車縫","type":"h"},{"anchor":"","text":"帆布袋耐不耐用，先看布的磅數：16 安士以上才撐得住筆電與水壺。再翻到內側看車縫，針距密、收尾有回針的，背兩年也不容易鬆線。湖青帆布袋用的就是 18 安士帆布，提把接縫還加了交叉車縫補強。","type":"p"},{"anchor":"sec-2","text":"內袋決定好不好用","type":"h"},{"anchor":"","text":"只有一個大空間的袋子，找鑰匙像撈魚。好的內袋至少分三格：一格放筆電、一格放手機與錢包、一格放水壺，東西各就各位，伸手就摸得到。","type":"p"},{"anchor":"sec-3","text":"肩背長度量給誰看","type":"h"},{"anchor":"","text":"提把垂長約 28 公分，穿厚外套也背得上肩，袋身剛好落在腰側，不會一直撞大腿。買之前拿捲尺量一下自己的舊袋子，比看尺寸表準得多。","type":"p"}],"date":"2026-12-18","minutes":6,"title":"帆布袋怎麼挑：厚度、內袋與肩背長度","toc":[{"anchor":"sec-1","label":"先看磅數與車縫"},{"anchor":"sec-2","label":"內袋決定好不好用"},{"anchor":"sec-3","label":"肩背長度量給誰看"}]},
    render: (s, x) => `<article class="sec article-body" id="${s.id}"><p class="post-meta"><time>${esc(x.date)}</time><span>約 ${x.minutes} 分鐘</span></p><h1>${esc(x.title)}</h1>${(x.toc ?? []).length ? `<nav class="article-toc" aria-label="目錄"><b>目錄</b>${list(x.toc, t => `<a href="#${esc(t.anchor)}">${esc(t.label)}</a>`)}</nav>` : ''}${list(x.blocks, b => b.type === 'h' ? `<h2 id="${esc(b.anchor)}">${esc(b.text)}</h2>` : `<p>${esc(b.text)}</p>`)}</article>`
  }/*ENTRY-END*/;
