/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 14:18:03
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorEnergyEfficiency from "./src/energy-efficiency.vue";

export const FbInspectorEnergyEfficiency: SFCWithInstall<
  typeof inspectorEnergyEfficiency
> = withInstall(inspectorEnergyEfficiency);
export default FbInspectorEnergyEfficiency;
