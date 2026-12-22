// VERI render item web:order-summary-bar（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'order-summary-bar';
export const row =
/*ROW-BEGIN*/["order-summary-bar","點餐總額列",["空","有品項"],{"count":2,"total":440,"ctas":[{"label":"送出點餐單"}],"note":"點餐總額列固定在畫面下方，件數與含稅總額同列核對，送出前再確認一次避免誤單。總額含稅與運費分開列示，數量變更即時重算，送出後進入訂單確認不再修改。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
