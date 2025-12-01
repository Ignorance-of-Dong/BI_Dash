/*
 * @Author: xiaowei
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-13 10:40:05
 * @Description: 图片组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import ChartLine from "./src/chart-line.vue";

export const FbChartLine: SFCWithInstall<typeof ChartLine> =
  withInstall(ChartLine);
export default FbChartLine;
