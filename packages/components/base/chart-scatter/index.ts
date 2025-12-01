/*
 * @Author: xiaowei
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-13 14:45:01
 * @Description: 图片组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import ChartScatter from "./src/chart-scatter.vue";

export const FbChartScatter: SFCWithInstall<typeof ChartScatter> =
  withInstall(ChartScatter);
export default FbChartScatter;
