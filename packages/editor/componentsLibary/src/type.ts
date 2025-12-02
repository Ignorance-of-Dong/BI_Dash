/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 15:01:51
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-25 15:05:16
 * @Description:
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes, PropType, CSSProperties } from "vue";

export const editorComponentsLibaryProps = buildProps({
  canvasId: {
    type: String,
    default: "",
  },
} as const);

export type EditorComponentsLibaryProps = ExtractPropTypes<
  typeof editorComponentsLibaryProps
>;

export type EditorCanvasCoreEmits = typeof editorComponentsLibaryProps;
