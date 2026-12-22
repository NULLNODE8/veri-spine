// VERI render item web:commerce-payment-reconcile（來源 skeletons-extract.mjs，entry 原文逐字，勿手改 marker 間）
import { escE, listE, headE, tmList, tmItems, jkPick } from '../helpers-extract.mjs';
export const id = 'commerce-payment-reconcile';
export const entry =
/*ENTRY-BEGIN*/{label:'核銷對帳',slots:['title','rows'],defaults:{title:'核銷對帳清單（範例）',rows:[{label:'末五碼 12345・訂單 AB12',amount:1280,status:'已核銷'},{label:'末五碼 67890・訂單 CD34',amount:860,status:'已核銷'},{label:'末五碼 24680・訂單 EF56',amount:540,status:'待確認'}]},render:(s,x)=>tmList(s,x,x.rows,t=>t.label,t=>'NT$'+Number(t.amount||0).toLocaleString('zh-TW')+'・'+t.status)}/*ENTRY-END*/;
