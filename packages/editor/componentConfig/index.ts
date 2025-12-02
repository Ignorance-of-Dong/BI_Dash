/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 15:41:30
 * @Description: 组件配置
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import ComponentConfig from "./src/componentConfig.vue";

export const FbComponentConfig: SFCWithInstall<typeof ComponentConfig> =
  withInstall(ComponentConfig);

export default FbComponentConfig;
