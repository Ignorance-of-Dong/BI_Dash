/*
 * @Author: yuanzengding
 * @Date: 2025-11-25 16:03:34
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 16:15:30
 * @Description:
 */
import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorConsumption from "../chart/src/consumption.vue";

export const FbInspectorConsumption: SFCWithInstall<
  typeof inspectorConsumption
> = withInstall(inspectorConsumption);
export default FbInspectorConsumption;
