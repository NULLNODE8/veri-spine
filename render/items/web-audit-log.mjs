// VERI render item web:audit-log（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'audit-log';
export const row =
/*ROW-BEGIN*/["audit-log","操作稽核紀錄列",["正常","空"],{"entries":[{"ts":"2026-12-22 10:15","actor":"營運人員 A","action":"核准退貨單 #R-204","target":"訂單 #102"},{"ts":"2026-12-22 09:42","actor":"營運人員 B","action":"調整庫存 12 → 8","target":"SKU-P01"},{"ts":"2026-12-22 09:05","actor":"系統排程","action":"匯出日報帳本","target":"2026-12-21"}]}]/*ROW-END*/;
export const entry = makeG52Entry(row);
