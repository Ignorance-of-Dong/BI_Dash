/*
 * @Author: zhangzheng
 * @Date: 2025-10-13 16:32:08
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-10 19:12:45
 * @Description:
 */
import type { App } from "vue";
import TestRect from "./components/TestRect.vue";

export const setupCustomComponent = (app: App<Element>) => {
  app.component("TestRect", TestRect);
};
