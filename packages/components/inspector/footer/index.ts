/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-11 15:08:34
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorFooter from "./src/footer.vue";

export const FbInspectorFooter: SFCWithInstall<typeof inspectorFooter> =
  withInstall(inspectorFooter);
export default FbInspectorFooter;
