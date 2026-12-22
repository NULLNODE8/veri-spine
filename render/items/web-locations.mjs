// VERI render item web:locations（來源 skeletons.mjs，entry 原文逐字，勿手改 marker 間）
import { esc, money, list, placeholderFace, stepperHtml, youtubeIdOf, vcardOf } from '../helpers-main.mjs';
export const id = 'locations';
export const entry =
/*ENTRY-BEGIN*/{
    label: '地點據點', slots: ['title', 'places'],
    defaults: {"places":[{"address":"台北市大同區迪化街一段 128 號","hours":"週二至週日 10:30–19:30","mapUrl":"","name":"台北迪化店","note":"捷運大橋頭站步行 8 分鐘","phone":"02-2558-1206"},{"address":"台中市西區民生路 368 巷 6 號","hours":"週三至週一 11:00–20:00","mapUrl":"","name":"台中審計店","note":"審計新村內，假日人潮多建議平日來","phone":"04-2301-8842"},{"address":"高雄市鹽埕區大勇路 1 號","hours":"週一至週日 10:00–21:00","mapUrl":"","name":"高雄駁二店","note":"輕軌駁二大義站步行 3 分鐘","phone":"07-521-3390"}],"title":"門市據點"},
    render: (s, x) => `<section class="sec locations" id="${s.id}"><h2>${esc(x.title)}</h2><div class="place-list">`
      + list(x.places, pl => {
          const map = pl.mapUrl || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(pl.address || pl.name || ''));
          return `<article class="place"><h3>${esc(pl.name)}</h3>`
            + `<p class="place-addr">${esc(pl.address)}</p>`
            + (pl.hours ? `<p class="place-hours">營業時間：${esc(pl.hours)}</p>` : '')
            + (pl.note ? `<p class="place-note">${esc(pl.note)}</p>` : '')
            + `<p class="place-actions"><a class="place-map" href="${esc(map)}" target="_blank" rel="noopener noreferrer">在地圖開啟</a>`
            + (pl.phone ? `<a class="place-tel" href="tel:${esc(String(pl.phone).replace(/[^0-9+]/g, ''))}">${esc(pl.phone)}</a>` : '')
            + `</p></article>`;
        })
      + `</div></section>`
  }/*ENTRY-END*/;
