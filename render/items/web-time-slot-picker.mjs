// VERI render item web:time-slot-picker（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'time-slot-picker';
export const row =
/*ROW-BEGIN*/["time-slot-picker","時段格選擇",["可選","已滿候補","已選"],{"slots":[{"id":"s1","time":"10:00","avail":2,"selected":true},{"id":"s2","time":"11:00","avail":0,"waitlist":true},{"id":"s3","time":"14:00","avail":3},{"id":"s4","time":"15:00","avail":1}],"note":"時段格選擇綁定可用名額，已滿時段保留顯示並提供候補，已選時段在摘要再次確認。可用名額即時更新，選取後保留十五分鐘完成預約，逾時釋出名額給候補名單。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
