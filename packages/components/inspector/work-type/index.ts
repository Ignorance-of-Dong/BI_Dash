/*
 * @Author: yuanzengding
 * @Date: 2025-11-25 16:03:34
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 16:03:34
 * @Description:
 */
import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorWorkType from "../chart/src/work-type.vue";

export const FbInspectorWorkType: SFCWithInstall<typeof inspectorWorkType> =
  withInstall(inspectorWorkType);
export default FbInspectorWorkType;
