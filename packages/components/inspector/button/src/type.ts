/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 16:48:37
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
      type:
        | "2D"
        | "measurement"
        | "cut"
        | "alpha"
        | "note"
        | "relation"
        | "color";
    }>,
    default: () => ({
      text: "按钮",
    }),
  },
  bigSpaceId: {
    type: String,
    default: "",
  },
} as const);

export type InspectorButtonProps = ExtractPropTypes<
  typeof inspectorButtonProps
>;

export const inspectorButtonEmits = {
  /**
   * 按钮点击事件
   */
  click: (event: MouseEvent) => true,
};

export type InspectorButtonEmits = typeof inspectorButtonEmits;
