/*
 * @Author: xiaowei
 * @Date: 2025-11-03 16:16:15
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-11 09:45:42
 * @Description:
 */
import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "./assets/main.css";

import FactVerseBI from "factverse-bi";
import { setupCustomComponent } from "./views/editor/cursorComponent";

const app = createApp(App);
setupCustomComponent(app);
app.use(createPinia());
app.use(router);
app.use(ElementPlus);
app.use(FactVerseBI);

app.mount("#app");
