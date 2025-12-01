/*
 * @Author: yuanzengding
 * @Date: 2025-11-20 11:31:31
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 15:03:24
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorChartProps = buildProps({
  /**
   * 配置
   */

  config: {
    type: Object as () => {
      option: any;

      title: string;
    },
    default: {
      option: {},
      title: "",
    },
  },
  scale: {
    type: Number,
    default: 1,
  },
} as const);

export type InspectorChartProps = ExtractPropTypes<typeof inspectorChartProps>;
