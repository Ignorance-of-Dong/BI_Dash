/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-29 17:06:51
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorEnergyEfficiencyProps = buildProps({
  /**
   * 图表数据
   */
  config: {
    type: Object as () => {
      title: string;
      option: { name: string; value: number }[];
    },
    default: () => ({
      title: "",
      option: [
        { name: "AHU过滤器剩余寿命", value: rand(0, 1).toFixed(2) },
        {
          name: "AHU可用性（过去7天）",
          value: rand(0, 1).toFixed(2),
        },
      ] as { name: string; value: number }[],
    }),
  },
  scale: {
    type: Number,
    default: 1,
  },
} as const);

export type InspectorEnergyEfficiencyProps = ExtractPropTypes<
  typeof inspectorEnergyEfficiencyProps
>;

export const rand = (low, high) => Math.random() * (high - low) + low;
