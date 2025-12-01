/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 14:10:11
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";
export const inspectorD3PieProps = buildProps({
  /**
   * title 标题
   */

  config: {
    type: Object as () => {
      data: {
        name: string;
        value: number;
        itemStyle?: {
          color?: string;
        };
      }[];

      title: string;
    },
    default: {
      data: [] as {
        name: string;
        value: number;
        itemStyle?: {
          color?: string;
        };
      }[],
      title: "",
    },
  },
  scale: {
    type: Number,
    default: 1,
  },
} as const);

export type InspectorTabProps = ExtractPropTypes<typeof inspectorD3PieProps>;
