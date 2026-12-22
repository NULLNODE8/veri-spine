// VERI render item web:import-export（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'import-export';
export const row =
/*ROW-BEGIN*/["import-export","匯入匯出面板",["待選檔","驗證中","錯誤列"],{"formats":["CSV","XLSX","JSON"],"template":"orders-template.csv","note":"匯入匯出面板先選格式再選檔案，驗證錯誤逐列指出，範本下載與匯出格式保持一致。匯入前先驗證欄位與格式，錯誤列下載修正後重傳，匯出檔案命名含日期避免覆蓋。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
