// VERI render item fx:precision-fader（來源 effects-calibration-c.mjs 資料列＋通用終態轉場）
import { makeCalibrationCEffect } from '../helpers-effects-c.mjs';
export const id = 'precision-fader';
export const row =
/*ROW-BEGIN*/["precision-fader","精密推桿微調","ui","點擊"]/*ROW-END*/;
export const entry = makeCalibrationCEffect(row);
