/*
 * @Author: zhangzheng
 * @Date: 2025-10-31 15:54:47
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-28 15:01:48
 * @Description: 编辑器工具栏组件
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";

import BaseDataConfig from "./src/dataConfig.vue";
export * from "./src";

// import { createApp } from "vue";

// const app = createApp({});

// import formCreate from "@form-create/element-ui";
// import install from "@form-create/element-ui/auto-import";
// formCreate.use(install);
// app.use(formCreate);
export const FbBaseDataConfig: SFCWithInstall<typeof BaseDataConfig> =
  withInstall(BaseDataConfig);

export default FbBaseDataConfig;
