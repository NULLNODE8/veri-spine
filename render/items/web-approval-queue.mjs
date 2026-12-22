// VERI render item web:approval-queue（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'approval-queue';
export const row =
/*ROW-BEGIN*/["approval-queue","待審核佇列",["待審","通過","退回"],{"items":[{"id":"ap1","title":"退款申請 #R-102（NT$680）","status":"待審"},{"id":"ap2","title":"促銷折扣碼 SUMMER10","status":"待審"},{"id":"ap3","title":"供應商帳戶變更申請","status":"待審"}],"note":"待審核佇列依送出時間排序，通過與退回都要留理由，退回通知申請人補件後重新排隊。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
