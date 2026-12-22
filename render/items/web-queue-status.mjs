// VERI render item web:queue-status（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'queue-status';
export const row =
/*ROW-BEGIN*/["queue-status","排隊進度",["等待","叫號","過號"],{"number":"A042","ahead":4,"etaMin":12,"metrics":["A042",4,12],"status":"等待","note":"排隊進度顯示號碼、前面組數與預估等待，叫號與過號狀態即時播報不靠顏色分辨。預估等待依前面組數與平均服務時間推算，過號保留十分鐘重新報到不重排。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
