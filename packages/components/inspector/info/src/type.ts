/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 15:04:09
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorInfoProps = buildProps({
  /**
   * 数据
   */
  config: {
    type: Object as () => {
      config: { protocol: string; address: string };
      title: string;
    },
    default: () => ({}),
  },
  scale: {
    type: Number,
    default: 1,
  },
} as const);

export type InspectorInfoProps = ExtractPropTypes<typeof inspectorInfoProps>;
