/*
 * @Author: xiaowei
 * @Date: 2025-11-03 16:16:15
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-01 18:06:36
 * @Description:
 */
import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import Components from "unplugin-vue-components/vite";
import { FactverseBIResolver } from "@factverse-bi/resolver";
import AutoImport from "unplugin-auto-import/vite";

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    target: "esnext", // 支持最新的 JavaScript 特性，包括 BigInt
  },
  optimizeDeps: {
    esbuildOptions: {
      target: "esnext", // 优化依赖项时也使用 esnext 目标
      supported: {
        bigint: true, // 明确支持 BigInt
      },
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  plugins: [
    vue(),
    Components({
      resolvers: [
        // FactverseBIResolver({
        //   importStyle: "sass",
        // }),
      ],
      dts: true,
    }),
    AutoImport({
      include: [
        /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
        /\.vue$/,
        /\.vue\?vue/, // .vue
        /\.md$/, // .md
      ],
      imports: ["vue", "pinia", "vue-router"],
      resolvers: [],
      eslintrc: {
        enabled: true, // Default `false`
        filepath: "./.eslintrc-auto-import.json", // Default `./.eslintrc-auto-import.json`
        globalsPropValue: true, // Default `true`, (true | false | 'readonly' | 'readable' | 'writable' | 'writeable')
      },
      vueTemplate: true,
      dts: true, //auto generation auto-imports.d.ts file
    }),
  ],
  server: {
    hmr: true,
    port: 8888,
    host: "0.0.0.0",
    proxy: {
      "/api": {
        target: "https://dtcs-dev102.datamesh.com/",
        changeOrigin: true,
      },
    },
  },
});
