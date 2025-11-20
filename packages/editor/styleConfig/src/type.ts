/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-17 18:21:06
 * @Description: 编辑器工具栏组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const editorToolBarProps = buildProps({
  /**
   * 缩放值
   */
  scale: {
    type: Number,
    default: 1,
  },
  styleConfig: {
    type: Function,
  },
} as const);

export type EditorToolBarProps = ExtractPropTypes<typeof editorToolBarProps>;
