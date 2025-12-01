/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-13 14:40:32
 * @Description: 图片组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";
export const chartProps = buildProps({
  /**
   * 图片 Value
   */
  // value: {
  //   type: [String, Number],
  //   default: "",
  // },
} as const);

// 获取组件props的类型
export type ChartProps = ExtractPropTypes<typeof chartProps>;
