// VERI render item web:commerce-limit-meter（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'commerce-limit-meter';
export const entry =
/*ENTRY-BEGIN*/{ label: '採購限量進度', slots: ['title', 'used', 'limit', 'unit'],
    defaults: { title: '本團採購進度', used: 36, limit: 50, unit: '件' },
    render: (s, x) => { const u = Math.max(0, Number(x.used) || 0), l = Math.max(1, Number(x.limit) || 1), p = Math.min(100, Math.round(u / l * 100));
      return headE(s, 'ex-meter', x.title) + `<p class="ex-num">${u}／${l} ${escE(x.unit)}（${p}%）</p><div class="ex-bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div><p class="cb-small">${u >= l ? '已達限量，停止接單' : '未達限量，可繼續下單'}</p></section>`; } }/*ENTRY-END*/;
