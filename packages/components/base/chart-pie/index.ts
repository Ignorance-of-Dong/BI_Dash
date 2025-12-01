/*
 * @Author: xiaowei
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-13 10:40:05
 * @Description: 图片组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import ChartPie from "./src/chart-pie.vue";

export const FbChartPie: SFCWithInstall<typeof ChartPie> =
  withInstall(ChartPie);
export default FbChartPie;
