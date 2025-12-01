/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 14:44:19
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorInfo from "./src/info.vue";

export const FbInspectorInfo: SFCWithInstall<typeof inspectorInfo> =
  withInstall(inspectorInfo);
export default FbInspectorInfo;
