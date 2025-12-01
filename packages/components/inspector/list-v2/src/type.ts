/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:20:12
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 15:26:55
 * @Description:
 */
import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";

export const inspectorListV2Props = buildProps({
  config: {
    type: Object as () => {
      data: {
        key: string[];
        value: {
          [key: string]: string;
        }[];
      };

      title: string;
    },
    default: {
      data: {
        key: ["报警设备", "持续时间", "报警类别"],
        value: [
          {
            报警设备: "NMODBUS_3_FCU-2-14",
            持续时间: "351天4小时",
            报警类别: "设备",
            id: "kjxfsdkj",
          },
          {
            报警设备: "NMODBUS_3_FCU-2-14",
            持续时间: "351天4小时",
            报警类别: "设备",
            id: "kjxfsdkj",
          },
          {
            报警设备: "NMODBUS_3_FCU-2-14",
            持续时间: "351天4小时",
            报警类别: "设备",
            id: "kjxfsdkj",
          },
          {
            报警设备: "NMODBUS_3_FCU-2-14",
            持续时间: "351天4小时",
            报警类别: "设备",
            id: "kjxfsdkj",
          },
          {
            报警设备: "NMODBUS_3_FCU-2-14",
            持续时间: "351天4小时",
            报警类别: "设备",
            id: "kjxfsdkj",
          },
        ],
      },
      title: "Top5 报警",
    },
  },
  scale: {
    type: Number,
    default: 1,
  },
} as const);

export type InspectorListV2Props = ExtractPropTypes<
  typeof inspectorListV2Props
>;
