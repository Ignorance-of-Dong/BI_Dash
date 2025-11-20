/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-19 14:54:35
 * @Description: 图片组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes, PropType } from "vue";

export interface ImageConfig {
  imageUrl: string;
  adaptation: "adaptation" | "original" | "equiratio";
}
export const imageProps = buildProps({
  config: {
    required: true,
    type: Object as PropType<ImageConfig>,
  },
  scale: {
    required: true,
    type: Number,
  },
  style: {
    type: Object,
    default: () => {},
  },
} as const);

export type ImageProps = ExtractPropTypes<typeof imageProps>;
