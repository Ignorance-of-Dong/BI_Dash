/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 14:49:30
 * @Description: 编辑器工具栏组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import InteractiveConfig from "./src/interactiveConfig.vue";
export * from "./src";

// import { createApp } from "vue";

// const app = createApp({});

// import formCreate from "@form-create/element-ui";
// import install from "@form-create/element-ui/auto-import";
// formCreate.use(install);
// app.use(formCreate);
export const FbInteractiveConfig: SFCWithInstall<typeof InteractiveConfig> =
  withInstall(InteractiveConfig);

export default FbInteractiveConfig;
