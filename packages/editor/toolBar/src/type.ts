/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:01:07
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-20 11:33:00
 * @Description: 编辑器工具栏组件 Typings
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes, Ref } from "vue";
import type {
  CanvasStyleData,
  ComponentData,
  EditMode,
} from "@factverse-bi/store/editor/type";

/**
 * 编辑器工具栏组件 Props
 */
export const editorToolBarProps = buildProps({
  /**
   * 缩放值
   */
  scale: {
    type: Number,
    default: 1,
  },
} as const);

export type EditorToolBarProps = ExtractPropTypes<typeof editorToolBarProps>;

/**
 * 缩放范围常量
 */
export const SCALE_CONSTANTS = {
  /** 最小缩放值 */
  MIN_SCALE: 10,
  /** 最大缩放值 */
  MAX_SCALE: 200,
  /** 默认缩放值 */
  DEFAULT_SCALE: 60,
  /** 快速缩放步长 */
  FAST_SCALE_STEP: 3,
  /** 普通缩放步长 */
  NORMAL_SCALE_STEP: 1,
  /** 缩放变化防抖延迟（毫秒） */
  SCALE_CHANGE_DEBOUNCE: 150,
  /** 初始化延迟（毫秒） */
  INIT_DELAY: 1000,
} as const;

/**
 * 事件名称常量
 */
export const TOOLBAR_EVENTS = {
  /** 初始化滚动事件 */
  INIT_SCROLL: "initScroll",
  /** 画布滚动还原事件 */
  CANVAS_SCROLL_RESTORE: "canvasScrollRestore",
} as const;

/**
 * 工具栏组合式函数返回类型
 */
export interface UseEditorToolBarReturn {
  /** 当前缩放值 */
  scale: Ref<number>;
  /** 缩放变化是否就绪 */
  scaleChangeReady: Ref<boolean>;
  /** 处理缩放变化 */
  handleScaleChange: () => void;
  /** 减小缩放 */
  scaleDecrease: (speed?: number) => void;
  /** 增大缩放 */
  scaleIncrease: (speed?: number) => void;
  /** 重新定位画布 */
  reposition: () => void;
  /** 处理鼠标滚轮事件 */
  handleMouseWheel: (e: WheelEvent) => void;
  /** 根据缩放值改变组件大小 */
  changeComponentsSizeWithScale: (scale: number) => void;
}

/**
 * 鼠标滚轮事件类型（扩展 WheelEvent）
 */
export interface ToolBarWheelEvent extends WheelEvent {
  /** 是否按下 Ctrl 键 */
  ctrlKey: boolean;
  /** 垂直滚动增量 */
  deltaY: number;
  /** 水平滚动增量 */
  deltaX: number;
}
