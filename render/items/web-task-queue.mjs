// VERI render item web:task-queue（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'task-queue';
export const row =
/*ROW-BEGIN*/["task-queue","待處理任務佇列",["待辦","完成","逾期"],{"tasks":[{"id":"t1","title":"核對今日訂單出貨單","status":"待辦","due":"14:00"},{"id":"t2","title":"補登倉庫盤點數量","status":"逾期","due":"10:00"},{"id":"t3","title":"回覆退貨申請 #204","status":"完成","due":"09:30"}],"note":"待處理任務佇列依到期時間排序，逾期任務明顯標示，勾選完成後進度即時更新。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
