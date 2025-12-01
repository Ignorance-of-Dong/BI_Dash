/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 17:12:05
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorDevices from "./src/devices.vue";

export const FbInspectorDevices: SFCWithInstall<typeof inspectorDevices> =
  withInstall(inspectorDevices);
export default FbInspectorDevices;
