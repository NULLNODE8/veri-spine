// VERI render item web:weather-card（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'weather-card';
export const entry =
/*ENTRY-BEGIN*/{
    label: '天氣資訊卡', variants: ['standard', 'compact'], slots: ['title', 'note', 'updatedAt', 'source', 'cities'],
    defaults: {"cities":[{"category":"北部","condition":"cloudy","feelsC":21,"highC":24,"humidity":72,"lowC":18,"name":"台北","rainChance":30,"tempC":21,"windKmh":14},{"category":"中部","condition":"sunny","feelsC":27,"highC":28,"humidity":58,"lowC":19,"name":"台中","rainChance":10,"tempC":26,"windKmh":10},{"category":"南部","condition":"sunny","feelsC":28,"highC":29,"humidity":62,"lowC":20,"name":"台南","rainChance":10,"tempC":27,"windKmh":9},{"category":"南部","condition":"rain","feelsC":26,"highC":27,"humidity":84,"lowC":22,"name":"高雄","rainChance":70,"tempC":24,"windKmh":18},{"category":"東部","condition":"cloudy","feelsC":23,"highC":25,"humidity":76,"lowC":19,"name":"花蓮","rainChance":40,"tempC":23,"windKmh":12}],"note":"以下為示範值，不是即時天氣；出貨前接真實資料來源並標更新時間。","source":"示範資料","title":"今日天氣","updatedAt":"2026-12-21 18:00"},
    render: (s, x) => {
      const COND = { sunny: '晴', cloudy: '多雲', rain: '雨', storm: '雷雨', snow: '雪', fog: '霧' };
      return `<section class="sec weather" id="${s.id}"><h2>${esc(x.title)}</h2>`
        + (x.note ? `<p class="note">${esc(x.note)}</p>` : '')
        + `<p class="weather-updated">${[x.updatedAt ? '更新 ' + x.updatedAt : '', x.source].filter(Boolean).map(esc).join('・')}</p>`
        + ((x.cities ?? []).length
          ? `<ul class="weather-list">${list(x.cities, c => `<li class="weather-card">`
              + `<p class="weather-city">${esc(c.name)}<span>${esc(COND[c.condition] ?? c.condition ?? '')}</span></p>`
              + `<p class="weather-temp">${Number(c.tempC)}°C</p>`
              + `<p class="weather-meta">${[c.category, '體感 ' + Number(c.feelsC) + '°C', Number(c.lowC) + '–' + Number(c.highC) + '°C',
                  '濕度 ' + Number(c.humidity) + '%', '風速 ' + Number(c.windKmh) + ' km/h', '降雨 ' + Number(c.rainChance) + '%']
                  .filter(Boolean).map(esc).join('・')}</p></li>`)}</ul>`
          : `<p class="empty">目前沒有天氣資料。</p>`)
        + `</section>`;
    }
  }/*ENTRY-END*/;
