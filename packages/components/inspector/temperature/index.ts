/*
 * @Author: yuanzengding
 * @Date: 2025-11-30 14:06:09
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 14:06:13
 * @Description:
 */
import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorTemperature from "../chart/src/temperature.vue";

export const FbInspectorTemperature: SFCWithInstall<
  typeof inspectorTemperature
> = withInstall(inspectorTemperature);
export default FbInspectorTemperature;
