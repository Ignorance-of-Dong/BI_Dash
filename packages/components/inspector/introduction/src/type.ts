/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 14:13:04
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorIntroductionProps = buildProps({
  /**
   * option 简介数据
   */
  // option: {
  //   type: Array as () => {
  //     label: string;
  //     value: number;
  //     unit: string;
  //   }[],
  //   default: () =>
  //     [] as {
  //       label: string;
  //       value: number;
  //       unit: string;
  //     }[],
  // },
  config: {
    type: Object as () => {
      option: {
        label: string;
        value: number;
        unit: string;
      }[];

      title: string;
    },
    default: () => ({
      option: [] as {
        label: string;
        value: number;
        unit: string;
      }[],
      title: "",
    }),
  },
} as const);

export type InspectorIntroductionProps = ExtractPropTypes<
  typeof inspectorIntroductionProps
>;
