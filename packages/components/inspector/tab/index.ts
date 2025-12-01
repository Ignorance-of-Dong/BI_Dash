/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-12 14:55:26
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorTab from "./src/tab.vue";

export const FbInspectorTab: SFCWithInstall<typeof inspectorTab> =
  withInstall(inspectorTab);
export default FbInspectorTab;
