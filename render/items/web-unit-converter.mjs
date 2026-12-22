// VERI render item web:unit-converter（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'unit-converter';
export const entry =
/*ENTRY-BEGIN*/{
    label: '匯率單位換算', variants: ['standard', 'compact'], slots: ['title', 'note', 'decimals', 'conversions'],
    defaults: {"conversions":[{"category":"匯率","factor":32.5,"fromUnit":"USD","label":"美元換台幣（示範匯率）","note":"示範匯率 1 USD = 32.5 TWD","offset":0,"toUnit":"TWD"},{"category":"匯率","factor":0.21,"fromUnit":"JPY","label":"日圓換台幣（示範匯率）","note":"示範匯率 1 JPY = 0.21 TWD","offset":0,"toUnit":"TWD"},{"category":"長度","factor":0.621371,"fromUnit":"km","label":"公里換英里","note":"1 km 約 0.62 mi","offset":0,"toUnit":"mi"},{"category":"重量","factor":2.20462,"fromUnit":"kg","label":"公斤換磅","note":"1 kg 約 2.20 lb","offset":0,"toUnit":"lb"},{"category":"溫度","factor":1.8,"fromUnit":"°C","label":"攝氏換華氏","note":"°F = °C × 1.8 + 32","offset":32,"toUnit":"°F"}],"decimals":2,"note":"匯率為示範值，不是即時匯率；換算在本機計算，不送出資料。","title":"匯率與單位換算"},
    render: (s, x) => `<section class="sec converter" id="${s.id}" data-wfs-converter data-decimals="${Number(x.decimals ?? 2)}"><h2>${esc(x.title)}</h2>`
      + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
      + `<div class="converter-box"><label class="converter-field">換算項目<select class="converter-select">`
      + list(x.conversions, (c, i) => `<option value="${i}" data-from="${esc(c.fromUnit)}" data-to="${esc(c.toUnit)}" data-factor="${Number(c.factor)}" data-offset="${Number(c.offset ?? 0)}">${esc(c.label)}${c.category ? '（' + esc(c.category) + '）' : ''}</option>`)
      + `</select></label>`
      + `<label class="converter-field"><span class="converter-from">${esc(x.conversions?.[0]?.fromUnit ?? '')}</span>`
      + `<input class="converter-input" type="number" inputmode="decimal" value="1" aria-label="輸入數值"></label>`
      + `<button type="button" class="converter-swap">交換方向</button>`
      + `<p class="converter-result" role="status" aria-live="polite"></p>`
      + `<p class="converter-note note"></p></div></section>`
  }/*ENTRY-END*/;
