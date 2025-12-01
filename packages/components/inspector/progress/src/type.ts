/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 10:13:59
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorProgressProps = buildProps({} as const);

export type InspectorProgressProps = ExtractPropTypes<
  typeof inspectorProgressProps
>;
