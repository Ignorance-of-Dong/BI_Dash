/*
 * @Author: zhangzheng
 * @Date: 2025-11-10 18:58:58
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-01 18:03:16
 * @Description:
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes, PropType, CSSProperties } from "vue";
import type { SpacesType } from "@factverse-bi/store/editor/type";

export const sandboxPreviewProps = buildProps({
  data: {
    type: Object as PropType<{
      [key: string]: SpacesType;
    }>,
    required: true,
  },
  spaceId: {
    type: String,
    required: true,
  },
  bigSpaceId: {
    type: String,
    required: true,
  },
} as const);

export type SandboxPreviewProps = ExtractPropTypes<typeof sandboxPreviewProps>;

/**
 * 缩放状态类型
 */
export interface ScaleStatus {
  scale: number;
  widthScale: number;
  heightScale: number;
}

/**
 * 预览区域样式类型
 */
export interface PreviewAreaStyle extends CSSProperties {
  backgroundImage: string;
}

/**
 * 预览区域项样式类型
 */
export interface PreviewAreaItemStyle extends CSSProperties {
  width: string;
  height: string;
  left: string;
  top: string;
  borderRadius: string;
}

/**
 * 组件样式类型（用于组件包装器）
 */
export type ComponentWrapperStyle = Record<string, string | number>;

/**
 * 组件内部样式类型
 */
export type ComponentStyle = Record<string, unknown>;
