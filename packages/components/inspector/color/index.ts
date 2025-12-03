/*
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:44:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:51:33
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorColorButton from "../button/src/color.vue";

export const FbInspectorColorButton: SFCWithInstall<
  typeof inspectorColorButton
> = withInstall(inspectorColorButton);
export default FbInspectorColorButton;
