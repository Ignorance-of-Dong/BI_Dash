/*
 * @Author: zhangzheng
 * @Date: 2025-10-13 16:32:08
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-17 15:58:50
 * @Description:
 */
import type { App } from "vue";
import TestRect from "./components/TestRect.vue";
import Image from "@factverse-bi/components/base/image/src/image.vue";

export const setupCustomComponent = (app: App<Element>) => {
  app.component("TestRect", TestRect);
  app.component("image", Image);
};
