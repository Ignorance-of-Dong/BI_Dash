/*
 * @Author: zhangzheng
 * @Date: 2025-11-17 16:44:14
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-25 15:19:53
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import editorComponentsLibary from "./src/editorComponentsLibary.vue";

export const FbEditorComponentsLibary: SFCWithInstall<
  typeof editorComponentsLibary
> = withInstall(editorComponentsLibary);
export default FbEditorComponentsLibary;
