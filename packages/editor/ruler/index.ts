/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-11 09:52:21
 * @Description: 标尺组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import editorRuler from "./src/editorRuler.vue";

export const FbEditorRuler: SFCWithInstall<typeof editorRuler> =
  withInstall(editorRuler);
export default editorRuler;
