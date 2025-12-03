/*
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:44:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:47:44
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorD2MapButton from "../button/src/d2-map.vue";

export const FbInspectorD2MapButton: SFCWithInstall<
  typeof inspectorD2MapButton
> = withInstall(inspectorD2MapButton);
export default FbInspectorD2MapButton;
