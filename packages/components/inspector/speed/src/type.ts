/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 17:48:29
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorSpeedProps = buildProps({
  /**
   * 按钮文本
   */
} as const);

export type InspectorSpeedProps = ExtractPropTypes<typeof inspectorSpeedProps>;

export const inspectorSpeedEmits = {
  change: (val: number) => true,
};
export type InspectorListEmits = typeof inspectorSpeedEmits;
