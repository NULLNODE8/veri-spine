// VERI render item web:bulk-action-bar（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'bulk-action-bar';
export const row =
/*ROW-BEGIN*/["bulk-action-bar","批次操作列",["隱藏","已選取"],{"selected":0,"actions":[{"id":"approve","label":"批次核准"},{"id":"export","label":"匯出清單"},{"id":"archive","label":"封存"}],"note":"批次操作列只在選取項目後出現，選取數量與可用操作同列，危險操作與一般操作分開。批次操作執行前顯示影響筆數，危險操作需二次確認，完成後顯示成功與失敗筆數。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
