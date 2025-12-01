/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 16:54:20
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes, PropType } from "vue";

export const inspectorButtonProps = buildProps({
  /**
   * 按钮文本
   */
  config: {
    required: true,
    type: Object as PropType<{
      text: string;
      type: "2D" | "measurement" | "cut" | "alpha" | "note" | "relation";
    }>,
    default: () => ({
      text: "按钮",
    }),
  },
} as const);

export type InspectorButtonProps = ExtractPropTypes<
  typeof inspectorButtonProps
>;
