// VERI render item web:fee-disclosure（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'fee-disclosure';
export const row =
/*ROW-BEGIN*/["fee-disclosure","手續費揭露列",["正常","免費"],{"fees":[{"label":"票面金額","amount":1200},{"label":"系統服務費","amount":30},{"label":"電子票發票處理費","amount":0}],"total":1230,"note":"手續費揭露列在選票前出現，票面、服務費與總額逐列對帳，免費項目也明寫零元。總額含稅與發票處理費，免費項目明寫零元，結帳頁金額與揭露列完全一致。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
