/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-11 09:53:20
 * @Description: 编辑器形状组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import editorShape from "./src/editorShape.vue";

export const FbEditorShape: SFCWithInstall<typeof editorShape> =
  withInstall(editorShape);
export default editorShape;
