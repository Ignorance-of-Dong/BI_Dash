/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-28 10:04:46
 * @Description: 文本组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes, PropType } from "vue";

export interface TextConfig {
  placeholder?: string;
  [key: string]: any;
}

export const textProps = buildProps({
  /**
   * 编辑器配置
   */
  config: {
    required: true,
    type: Object as PropType<TextConfig>,
  },
  /**
   * 缩放比例
   */
  scale: {
    required: true,
    type: Number,
  },
  /**
   * 样式
   */
  style: {
    type: Object,
    default: () => ({}),
  },
  editing: {
    type: Boolean,
    default: false,
  },
} as const);

export type TextProps = ExtractPropTypes<typeof textProps>;
