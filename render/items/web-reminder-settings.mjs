// VERI render item web:reminder-settings（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'reminder-settings';
export const row =
/*ROW-BEGIN*/["reminder-settings","提醒設定",["開","關"],{"enabled":true,"lead":"24 小時前","channels":["Email","簡訊","LINE 通知"],"note":"提醒設定可開關管道與提前量，管道最多三個，關閉提醒時保留設定值方便重新開啟。提醒管道可複選，提前量提供一小時、一天與三天，變更後立即生效並寄送測試。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
