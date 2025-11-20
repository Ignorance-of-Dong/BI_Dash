/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-17 16:44:50
 * @Description: 编辑器画布核心组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes, PropType, CSSProperties } from "vue";
import type { ComponentData } from "@factverse-bi/store/editor/type";

/**
 * 画布配置类型
 */
export interface CanvasConfig {
  width: number;
  height: number;
  scale: number;
  [key: string]: any;
}

/**
 * 画布样式类型
 */
export interface CanvasStyleObject extends CSSProperties {
  width: string;
  height: string;
}

/**
 * 形状样式类型（用于组件包装器）
 */
export type ShapeStyle = Record<string, string | number>;

/**
 * 组件样式类型
 */
export type ComponentStyleObject = Record<string, unknown>;

/**
 * 形状CSS类列表类型
 */
export interface ShapeClassList {
  [key: string]: boolean;
}

export const editorCanvasCoreProps = buildProps({
  canvasId: {
    type: String,
    default: "",
  },
  components: {
    type: Array as PropType<ComponentData[]>,
    default: () => [],
  },
  canvasConfig: {
    type: Object as PropType<CanvasConfig>,
    default: () => ({
      width: 0,
      height: 0,
      scale: 1,
    }),
  },
} as const);

export type EditorCanvasCoreProps = ExtractPropTypes<
  typeof editorCanvasCoreProps
>;

export const editorCanvasCoreEmits = {
  componnetClick: (componentItem: ComponentData) =>
    componentItem && typeof componentItem === "object" && "id" in componentItem,
};
export type EditorCanvasCoreEmits = typeof editorCanvasCoreEmits;
