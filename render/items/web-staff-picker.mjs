// VERI render item web:staff-picker（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'staff-picker';
export const row =
/*ROW-BEGIN*/["staff-picker","服務人員選擇",["可選","休假","已選"],{"staff":[{"id":"st1","name":"設計師 A（示範）","role":"資深設計師","off":false,"selected":true},{"id":"st2","name":"設計師 B（示範）","role":"造型師","off":false},{"id":"st3","name":"設計師 C（示範）","role":"染燙專家","off":true}],"note":"服務人員選擇顯示專長與休假狀態，休假者停用不可選，已選人員在預約摘要同步呈現。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
