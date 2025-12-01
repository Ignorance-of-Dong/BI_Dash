/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 17:33:37
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorTemperatureCooling from "../chart/src/temperature-cooling.vue";

export const FbInspectorTemperatureCooling: SFCWithInstall<
  typeof inspectorTemperatureCooling
> = withInstall(inspectorTemperatureCooling);
export default FbInspectorTemperatureCooling;
