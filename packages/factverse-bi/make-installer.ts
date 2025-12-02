/*
 * @Author: xiaowei
 * @Date: 2025-11-04 11:26:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-25 18:52:17
 * @Description:
 */
import { INSTALLED_KEY } from "@factverse-bi/constants";
import formCreate from "@form-create/element-ui";
import formCreateInstall from "@form-create/element-ui/auto-import";

import type { App, Plugin } from "vue";

export const makeInstaller = (components: Plugin[] = []) => {
  const install = (app: App) => {
    if (app[INSTALLED_KEY]) return;

    app[INSTALLED_KEY] = true;
    components.forEach((c) => app.use(c));
    formCreate.use(formCreateInstall);
    app.use(formCreate);
  };

  return {
    install,
  };
};
