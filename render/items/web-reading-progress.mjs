// VERI render item web:reading-progress（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'reading-progress';
export const row =
/*ROW-BEGIN*/["reading-progress","閱讀進度條",["閱讀中","讀完"],{"progress":45,"heightPx":4,"note":"閱讀進度條高度四像素固定頂部，進度隨捲動更新，讀完狀態停在百分之百不循環。進度以文章捲動比例計算，不含頁首頁尾，回到頂部歸零，讀完後顯示完成狀態。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
