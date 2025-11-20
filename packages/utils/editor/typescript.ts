/*
 * @Author: zhangzheng
 * @Date: 2025-11-20 10:30:44
 * @Description:
 * @LastEditTime: 2025-11-20 11:06:40
 * @LastEditors: zhangzheng
 */

import type { CanvasItem as CanvasData } from "@factverse-bi/store/editor/type";

/** 矩形区域接口 */
export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** adjustCanvasWidth 函数的 otherData 参数类型 */
export interface AdjustCanvasWidthOtherData {
  newLeft: number;
  newWidth: number;
  componentId: string;
  originalCanvasData: CanvasData;
  componentRightSpace: number;
}

/** adjustComponentPosition 函数的 otherData 参数类型 */
export interface AdjustComponentPositionOtherData {
  resultTop: number;
  resultHeight: number;
  originalCanvasData: CanvasData;
}

/** getRemainingArae 函数的返回值类型 */
export interface RemainingAraeStyle {
  width: string;
  height: string;
  top: string;
  left: string;
}

/** 点坐标接口 */
export interface Point {
  x: number;
  y: number;
}

/** 调整点信息接口 */
export interface PointInfo {
  center: Point;
  curPoint: Point;
  symmetricPoint: Point;
}

/** 编辑器模式类型 */
export type EditorMode = "sandbox" | "dash";

/** 调整点位置类型 */
export type ResizePointPosition =
  | "lt"
  | "t"
  | "rt"
  | "r"
  | "rb"
  | "b"
  | "lb"
  | "l";
