/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 17:26:09
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorSpeed from "./src/speed.vue";

export const FbInspectorSpeed: SFCWithInstall<typeof inspectorSpeed> =
  withInstall(inspectorSpeed);
export default FbInspectorSpeed;
