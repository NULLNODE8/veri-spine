// VERI render item web:ticket-tier-picker（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'ticket-tier-picker';
export const row =
/*ROW-BEGIN*/["ticket-tier-picker","票種選擇",["可售","售完","早鳥截止"],{"tiers":[{"id":"early","name":"早鳥票","price":800,"remain":0,"state":"早鳥截止"},{"id":"std","name":"一般單人票","price":1200,"remain":15,"state":"可售"},{"id":"vip","name":"前排交流票","price":2400,"remain":0,"state":"售完"}],"note":"票種選擇揭露價格與剩餘數量，早鳥截止與售完狀態分開標示，選票前先看手續費。每票種剩餘數量即時更新，售完票種保留顯示，選取數量上限在購票前寫清楚。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
