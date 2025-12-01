/*
 * @Author: xiaowei
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-13 10:40:05
 * @Description: 图片组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import Chart from "./src/chart.vue";

export const FbChart: SFCWithInstall<typeof Chart> = withInstall(Chart);
export default FbChart;
