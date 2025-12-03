/*
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:44:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:51:33
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorAlphaButton from "../button/src/alpha.vue";

export const FbInspectorAlphaButton: SFCWithInstall<
  typeof inspectorAlphaButton
> = withInstall(inspectorAlphaButton);
export default FbInspectorAlphaButton;
