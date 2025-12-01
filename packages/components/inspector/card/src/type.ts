/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-11 17:07:52
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorCardProps = buildProps({
  /**
   * header 标题
   */
  title: {
    type: String,
    default: "标题",
  },
} as const);

export type InspectorCardProps = ExtractPropTypes<typeof inspectorCardProps>;
