/*
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:44:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:50:36
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorCutButton from "../button/src/cut.vue";

export const FbInspectorCutButton: SFCWithInstall<typeof inspectorCutButton> =
  withInstall(inspectorCutButton);
export default FbInspectorCutButton;
