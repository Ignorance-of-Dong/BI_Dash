/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-12 10:58:54
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorList from "./src/list.vue";

export const FbInspectorList: SFCWithInstall<typeof inspectorList> =
  withInstall(inspectorList);
export default FbInspectorList;
