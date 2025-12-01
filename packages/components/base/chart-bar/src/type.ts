/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-13 15:15:51
 * @Description: 图片组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";
import VCharts from "vue-echarts";
export const chartBarProps = buildProps({
  /**
   * 图表配置项
   */
  option: VCharts.props.option,
} as const);

// 获取组件props的类型
export type ChartProps = ExtractPropTypes<typeof chartBarProps>;
