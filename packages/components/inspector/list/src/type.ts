/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 14:37:14
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorListProps = buildProps({
  /**
   * 列表数据
   */
  // config: {
  //   type: Object as () => {
  //     data: { name: string; id: string }[];
  //   },
  //   default: () => ({ data: [] } as { data: { name: string; id: string }[] }),
  //   validator: (value: any) => {
  //     if (Array.isArray(value.data)) {
  //       return true;
  //     }
  //     return false;
  //   },
  // },
  bigSpaceId: {
    type: String,
    default: "",
  },
} as const);

export type InspectorListProps = ExtractPropTypes<typeof inspectorListProps>;
