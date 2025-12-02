/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 14:49:55
 * @Description: 编辑器工具栏组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const interactiveConfigProps = buildProps({
  /**
   * 缩放值
   */
  scale: {
    type: Number,
    default: 1,
  },
  styleConfig: {
    type: Object,
  },
} as const);

export type InteractiveConfigProps = ExtractPropTypes<
  typeof interactiveConfigProps
>;
