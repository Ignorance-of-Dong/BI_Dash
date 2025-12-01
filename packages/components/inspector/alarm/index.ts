/*
 * @Author: yuanzengding
 * @Date: 2025-11-30 14:06:09
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 14:06:13
 * @Description:
 */
import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorAlarm from "../chart/src/alarm.vue";

export const FbInspectorAlarm: SFCWithInstall<typeof inspectorAlarm> =
  withInstall(inspectorAlarm);
export default FbInspectorAlarm;
