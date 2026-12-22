// VERI render item web:service-menu（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'service-menu';
export const row =
/*ROW-BEGIN*/["service-menu","服務項目與價格清單",["正常","停售"],{"services":[{"id":"sv1","name":"基礎洗剪造型","duration":"60 分鐘","price":900,"stopped":false},{"id":"sv2","name":"深層頭皮養護","duration":"45 分鐘","price":1200,"stopped":false},{"id":"sv3","name":"季節限定護髮（停售）","duration":"50 分鐘","price":1500,"stopped":true}],"note":"服務項目與價格清單寫明時長，停售項目保留顯示並標示，價格在選取前完整揭露。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
