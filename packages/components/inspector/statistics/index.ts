/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 11:07:26
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorStatistics from "../d3-pie/src/statistics.vue";

export const FbInspectorStatistics: SFCWithInstall<typeof inspectorStatistics> =
  withInstall(inspectorStatistics);
export default FbInspectorStatistics;
