/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-10 09:57:39
 * @Description: 编辑器画布核心组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import editorCanvasCore from "./src/editorCanvasCore.vue";

export const FbEditorCanvasCore: SFCWithInstall<typeof editorCanvasCore> =
  withInstall(editorCanvasCore);
export default editorCanvasCore;
