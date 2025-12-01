/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-19 11:35:09
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorIntroduction from "./src/introduction.vue";

export const FbInspectorIntroduction: SFCWithInstall<
  typeof inspectorIntroduction
> = withInstall(inspectorIntroduction);
export default FbInspectorIntroduction;
