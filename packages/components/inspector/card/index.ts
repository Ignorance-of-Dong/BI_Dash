/*
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:19
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-11 16:41:39
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorCard from "./src/card.vue";

export const FbInspectorCard: SFCWithInstall<typeof inspectorCard> =
  withInstall(inspectorCard);
export default FbInspectorCard;
