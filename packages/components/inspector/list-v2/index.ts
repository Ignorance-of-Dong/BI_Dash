/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-12 14:04:33
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorListV2 from "./src/list-v2.vue";

export const FbInspectorListV2: SFCWithInstall<typeof inspectorListV2> =
  withInstall(inspectorListV2);
export default FbInspectorListV2;
