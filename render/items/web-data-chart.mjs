// VERI render item web:data-chart（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'data-chart';
export const entry =
/*ENTRY-BEGIN*/{
    label: '數據圖表', variants: ['bar', 'line'], slots: ['title', 'unit', 'note', 'points'],
    defaults: {"note":"資料來源：山霧選物後台訂單統計（示範值，出貨前換成真實數字）。11 月 1,284 筆為最高，較 7 月成長 68%，年末group-buy前先備貨。","points":[{"label":"7月","value":763},{"label":"8月","value":811},{"label":"9月","value":904},{"label":"10月","value":1056},{"label":"11月","value":1284}],"title":"2026 年 7–11 月每月訂單","unit":"筆"},
    render: (s, x) => {
      const pts = (x.points ?? []).map(pt => ({ label: String(pt.label ?? ''), value: Number(pt.value) || 0 }));
      const max = Math.max(1, ...pts.map(pt => pt.value)), min = Math.min(0, ...pts.map(pt => pt.value));
      const W = 720, H = 320, padL = 8, padB = 34, padT = 26;
      const iw = W - padL * 2, ih = H - padB - padT;
      const y = v => padT + ih - ((v - min) / (max - min || 1)) * ih;
      const variant = s.variant === 'line' ? 'line' : 'bar';
      let marks = '';
      if (variant === 'bar') {
        const bw = Math.min(88, iw / Math.max(1, pts.length) * 0.58);
        marks = pts.map((pt, i) => {
          const cx = padL + iw * (i + 0.5) / Math.max(1, pts.length);
          const top = y(Math.max(0, pt.value)), base = y(0);
          return `<rect class="chart-bar${pt.value === max ? ' is-max' : ''}" x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(2, base - top).toFixed(1)}" rx="4"></rect>`
            + `<text class="chart-val" x="${cx.toFixed(1)}" y="${(top - 8).toFixed(1)}" text-anchor="middle">${esc(pt.value)}${esc(x.unit || '')}</text>`
            + `<text class="chart-lab" x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle">${esc(pt.label)}</text>`;
        }).join('');
      } else {
        const px = i => padL + (pts.length > 1 ? iw * i / (pts.length - 1) : iw / 2);
        const line = pts.map((pt, i) => `${px(i).toFixed(1)},${y(pt.value).toFixed(1)}`).join(' ');
        marks = `<polyline class="chart-line" points="${line}" fill="none"></polyline>`
          + pts.map((pt, i) => `<circle class="chart-dot" cx="${px(i).toFixed(1)}" cy="${y(pt.value).toFixed(1)}" r="5"></circle>`
            + `<text class="chart-val" x="${px(i).toFixed(1)}" y="${(y(pt.value) - 12).toFixed(1)}" text-anchor="middle">${esc(pt.value)}${esc(x.unit || '')}</text>`
            + `<text class="chart-lab" x="${px(i).toFixed(1)}" y="${H - 10}" text-anchor="middle">${esc(pt.label)}</text>`).join('');
      }
      const summary = pts.map(pt => `${pt.label} ${pt.value}${x.unit || ''}`).join('、');
      return `<section class="sec chart" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(x.title)}：${esc(summary)}">`
        + `<line class="chart-axis" x1="${padL}" y1="${y(0).toFixed(1)}" x2="${W - padL}" y2="${y(0).toFixed(1)}"></line>${marks}</svg>`
        + `<details class="chart-table-wrap"><summary>數據表（無障礙替代）</summary><table class="chart-table"><thead><tr><th scope="col">項目</th><th scope="col">數值${x.unit ? '（' + esc(x.unit) + '）' : ''}</th></tr></thead><tbody>`
        + pts.map(pt => `<tr><th scope="row">${esc(pt.label)}</th><td>${esc(pt.value)}</td></tr>`).join('')
        + `</tbody></table></details><p class="note">${esc(x.note)}</p></section>`;
    }
  }/*ENTRY-END*/;
