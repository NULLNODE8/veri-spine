// VERI render item web:role-permissions（來源 skeletons-calibration52.mjs 資料列＋通用 renderer）
import { makeG52Entry } from '../helpers-calibration52.mjs';
export const id = 'role-permissions';
export const row =
/*ROW-BEGIN*/["role-permissions","角色權限矩陣",["正常","唯讀"],{"readonly":false,"roles":[{"id":"admin","label":"管理員"},{"id":"ops","label":"營運"},{"id":"viewer","label":"檢視者"}],"perms":[{"id":"order_read","label":"檢視訂單"},{"id":"order_edit","label":"修改訂單"},{"id":"export","label":"匯出報表"}],"note":"角色權限矩陣逐格對照，唯讀模式停用所有開關，權限變更需管理員確認後才生效。"}]/*ROW-END*/;
export const entry = makeG52Entry(row);
