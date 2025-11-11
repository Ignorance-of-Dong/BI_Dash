/*
 * @Author: zhangzheng
 * @Date: 2025-11-10 18:58:58
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-10 18:58:58
 * @Description:
 */

import { buildProps } from "@factverse-bi/utils";
import type { ExtractPropTypes } from "vue";
export const sandboxPreviewProps = buildProps({
  componentList: {
    type: Array as any,
    default: () => [],
  },
} as const);

export type SandboxPreviewProps = ExtractPropTypes<typeof sandboxPreviewProps>;
