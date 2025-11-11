/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-11 09:51:54
 * @Description: 仪表板编辑器
 */
import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import dashboardEditor from "./src/dashboardEditor.vue";

export const FbDashboardEditor: SFCWithInstall<typeof dashboardEditor> =
  withInstall(dashboardEditor);
export default dashboardEditor;
