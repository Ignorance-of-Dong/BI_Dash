/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 11:07:26
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorD3Pie from "./src/d3-pie.vue";

export const FbInspectorD3Pie: SFCWithInstall<typeof inspectorD3Pie> =
  withInstall(inspectorD3Pie);
export default FbInspectorD3Pie;
