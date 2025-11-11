/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-10 18:54:43
 * @Description: 沙盒编辑器 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const sandboxEditorProps = buildProps({
  /**
   * 画布 ID
   */
  canvasId: {
    type: String,
    default: "canvas-main",
  },
  componentList: {
    type: Array as any,
    default: () => [],
  },
} as const);

export type SandboxEditorProps = ExtractPropTypes<typeof sandboxEditorProps>;
