/*
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:44:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:44:23
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorRelationButton from "../button/src/relation.vue";

export const FbInspectorRelationButton: SFCWithInstall<
  typeof inspectorRelationButton
> = withInstall(inspectorRelationButton);
export default FbInspectorRelationButton;
