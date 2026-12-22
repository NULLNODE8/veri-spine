// VERI render item web:commerce-admin-queue（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'commerce-admin-queue';
export const entry =
/*ENTRY-BEGIN*/tmItems('後台待處理佇列',[{label:'付款核銷待確認',meta:'末五碼已送出 3 筆，核對後訂單成立',status:'待處理'},{label:'缺貨退款待處理',meta:'商品缺貨 1 筆，確認退款金額與帳戶',status:'待處理'},{label:'出貨清單待匯出',meta:'已付款 12 筆，匯出賣貨便出貨檔',status:'待處理'}])/*ENTRY-END*/;
