/*
 * @Author: xiaowei
 * @Date: 2025-11-03 16:16:15
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-17 15:58:16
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
// import { setupCustomComponent } from "./views/editor/cursorComponent";
// import image from "@factverse-bi/components/base/image";

const app = createApp(App);
// setupCustomComponent(app);
app.use(createPinia());
app.use(router);
app.use(ElementPlus);
app.use(FactVerseBI);
// app.use(image);

app.mount("#app");
