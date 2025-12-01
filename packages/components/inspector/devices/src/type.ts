/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 16:58:09
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorDevicesProps = buildProps({
  /**
   * 列表数据
   */
  // data: {
  //   type: Object as () => {
  //     header?: {
  //       label: string;
  //       key: string;
  //       props?: { [key: string]: any };
  //       slots?: { [key: string]: any };
  //     }[];
  //     data: { [key: string]: any }[];
  //   },
  //   default: () => {
  //     return {
  //       header: [],
  //       data: [],
  //     };
  //   },
  // },
  scale: {
    type: Number,
    default: 1,
  },
} as const);

export type InspectorDevicesProps = ExtractPropTypes<
  typeof inspectorDevicesProps
>;
