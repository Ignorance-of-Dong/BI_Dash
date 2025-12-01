/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-29 11:40:16
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorTabProps = buildProps({
  /**
   * tab 选项卡列表
   */
  tabOption: {
    type: Array as () => Array<{ type: string; name: string }>,
    default: () =>
      [
        {
          type: "room",
          name: "房间",
        },
        {
          type: "system",
          name: "系统",
        },
        {
          type: "device",
          name: "设备",
        },
      ] as Array<{ type: string; name: string }>,
  },
} as const);

export type InspectorTabProps = ExtractPropTypes<typeof inspectorTabProps>;

export const inspectorTabEmits = {
  /**
   * 切换 tab 触发事件
   */
  change: (type: string) => true,
};
export type InspectorTabEmits = typeof inspectorTabEmits;
