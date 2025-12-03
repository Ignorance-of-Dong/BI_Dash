/*
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:44:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:46:43
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorMeasurementButton from "../button/src/measurement.vue";

export const FbInspectorMeasurementButton: SFCWithInstall<
  typeof inspectorMeasurementButton
> = withInstall(inspectorMeasurementButton);
export default FbInspectorMeasurementButton;
