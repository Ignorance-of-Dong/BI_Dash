/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-11 09:53:39
 * @Description: 编辑器工具栏组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import EditorToolBar from "./src/editorToolBar.vue";

export const FbEditorToolBar: SFCWithInstall<typeof EditorToolBar> =
  withInstall(EditorToolBar);
export default EditorToolBar;
