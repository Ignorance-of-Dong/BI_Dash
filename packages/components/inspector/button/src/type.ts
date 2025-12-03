/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 15:04:58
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
  componentInfo: {
    type: Object,
    required: true,
  },
  editing: {
    type: Boolean,
    required: true,
    default: () => false,
  },
} as const);

export type InspectorButtonProps = ExtractPropTypes<
  typeof inspectorButtonProps
>;

export const inspectorButtonEmits = {
  /**
   * 按钮点击事件
   */
  interactive: ({ event: MouseEvent, componentInfo: any }) => true,
};

export type InspectorButtonEmits = typeof inspectorButtonEmits;
