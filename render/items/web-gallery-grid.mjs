// VERI render item web:gallery-grid（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'gallery-grid';
export const entry =
/*ENTRY-BEGIN*/{
    label: '圖牆網格', slots: ['title', 'lightbox', 'tiles'],
    variants: ['grid', 'wide', 'compact'],
    defaults: {"lightbox":"yes","tiles":[{"alt":"湖青帆布袋示意插圖","caption":"厚磅帆布・NT$680","focalX":50,"focalY":50,"category":"包袋","label":"湖青帆布袋","year":"2026","ratio":"4/3","src":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 800 600%27><rect width=%27800%27 height=%27600%27 fill=%27%233E6B7E%27/><rect x=%27240%27 y=%27210%27 width=%27320%27 height=%27280%27 rx=%2724%27 fill=%27%23EFE7D8%27/><path d=%27M320 210 V150 a80 80 0 0 1 160 0 V210%27 fill=%27none%27 stroke=%27%23EFE7D8%27 stroke-width=%2728%27/></svg>"},{"alt":"磚紅方格筆記本示意插圖","caption":"A5 可攤平・NT$320","focalX":50,"focalY":50,"category":"文具","label":"磚紅方格筆記本","year":"2026","ratio":"4/3","src":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 800 600%27><rect width=%27800%27 height=%27600%27 fill=%27%23A84A32%27/><rect x=%27260%27 y=%27120%27 width=%27280%27 height=%27360%27 rx=%2716%27 fill=%27%23F4EDE0%27/><path d=%27M300 200 H500 M300 260 H500 M300 320 H500 M300 380 H460%27 stroke=%27%23A84A32%27 stroke-width=%2710%27/></svg>"},{"alt":"森林綠輕量外套示意插圖","caption":"防潑水・NT$1,880","focalX":50,"focalY":50,"category":"服飾","label":"森林綠輕量外套","year":"2025","ratio":"4/3","src":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 800 600%27><rect width=%27800%27 height=%27600%27 fill=%27%232F4F3E%27/><path d=%27M330 130 L210 210 L280 330 L280 480 L520 480 L520 330 L590 210 L470 130 L400 190 Z%27 fill=%27%23E8E0D0%27/></svg>"},{"alt":"手工陶杯示意插圖","caption":"霧面釉 320ml・NT$480","focalX":50,"focalY":50,"category":"器皿","label":"手工陶杯","year":"2025","ratio":"4/3","src":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 800 600%27><rect width=%27800%27 height=%27600%27 fill=%27%23EFE7D8%27/><path d=%27M270 200 H500 L470 460 H300 Z%27 fill=%27%23C65D3B%27/><path d=%27M500 250 a70 70 0 0 1 0 140%27 fill=%27none%27 stroke=%27%23C65D3B%27 stroke-width=%2730%27/></svg>"},{"alt":"亞麻圍裙示意插圖","caption":"交叉背帶・NT$980","focalX":50,"focalY":50,"category":"廚房","label":"亞麻圍裙","year":"2024","ratio":"4/3","src":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 800 600%27><rect width=%27800%27 height=%27600%27 fill=%27%23D9C7A7%27/><path d=%27M320 120 H480 L520 480 H280 Z%27 fill=%27%232F4F3E%27/><rect x=%27340%27 y=%27340%27 width=%27120%27 height=%2790%27 rx=%2712%27 fill=%27%23EFE7D8%27/></svg>"},{"alt":"冷泡茶禮盒示意插圖","caption":"四款茶包・NT$560","focalX":50,"focalY":50,"category":"食品","label":"冷泡茶禮盒","year":"2024","ratio":"4/3","src":"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 800 600%27><rect width=%27800%27 height=%27600%27 fill=%27%237A8B5A%27/><rect x=%27230%27 y=%27190%27 width=%27340%27 height=%27240%27 rx=%2718%27 fill=%27%23F4EDE0%27/><path d=%27M230 270 H570 M400 190 V430%27 stroke=%27%237A8B5A%27 stroke-width=%2716%27/></svg>"}],"title":"本週選物牆"},
    render: (s, x) => {
      const tiles = Array.isArray(x.tiles) ? x.tiles : [];
      const phTotal = tiles.filter(t => !t.src).length;
      // 全牆無圖且 ≤6 件才不等大錯位（7/5/4 欄）；12 件以上等大索引牆；手機取消錯位（CSS）
      const stagger = phTotal === tiles.length && tiles.length > 0 && tiles.length <= 6
        && (!s.variant || s.variant === 'grid');
      const spans = [7, 5, 4, 4, 4, 7];
      let ph = 0;
      return `<section class="sec gallery" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + `<div class="tiles${stagger ? ' tiles-stagger' : ''}${phTotal >= 12 ? ' tiles-index' : ''}">`
        + list(tiles, (t, i) => {
          const cap = `<figcaption><span class="tile-label">${esc(t.label)}</span>`
            + `${t.caption ? `<small class="tile-caption">${esc(t.caption)}</small>` : ''}</figcaption>`;
          if (!t.src) {
            const idx = ph++;
            const span = stagger ? ` ph-span-${spans[i] ?? 4}${i === 1 ? ' ph-offset' : ''}` : '';
            const face = placeholderFace({ index: idx, total: phTotal, label: t.label,
              year: t.year || '', category: t.category || '',
              cover: stagger && spans[i] === 7 ? undefined : '' });
            return `<figure class="tile tile-empty${span}">`
              + face.replace('class="tile-face', `style="aspect-ratio:${esc(t.ratio || '4/3')}" class="tile-face`)
              + cap + '</figure>';
          }
          const img = `<img src="${esc(t.src)}" alt="${esc(t.alt || t.label)}" style="object-position:${Number(t.focalX ?? 50)}% ${Number(t.focalY ?? 50)}%">`;
          const inner = x.lightbox !== 'no'
            ? `<button type="button" class="tile-btn" data-wfs-lightbox data-full="${esc(t.src)}" data-caption="${esc(t.caption || t.label)}" data-alt="${esc(t.alt || t.label)}" aria-label="放大檢視 ${esc(t.label)}">${img}</button>${cap}`
            : img + cap;
          return `<figure class="tile t${i % 3}" style="aspect-ratio:${esc(t.ratio || '4/3')}">${inner}</figure>`;
        }) + '</div></section>';
    }
  }/*ENTRY-END*/;
