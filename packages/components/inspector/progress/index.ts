/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 10:04:45
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorProgress from "./src/progress.vue";

export const FbInspectorProgress: SFCWithInstall<typeof inspectorProgress> =
  withInstall(inspectorProgress);
export default FbInspectorProgress;
