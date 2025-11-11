/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-11 09:52:11
 * @Description: 编辑器布局组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import editorLayout from "./src/editorLayout.vue";

export const FbEditorLayout: SFCWithInstall<typeof editorLayout> =
  withInstall(editorLayout);
export default editorLayout;
