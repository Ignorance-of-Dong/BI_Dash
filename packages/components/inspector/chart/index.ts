/*
 * @Author: yuanzengding
 * @Date: 2025-11-20 11:31:05
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 11:33:38
 * @Description:
 */
import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorChart from "./src/chart.vue";

export const FbInspectorChart: SFCWithInstall<typeof inspectorChart> =
  withInstall(inspectorChart);
export default FbInspectorChart;
