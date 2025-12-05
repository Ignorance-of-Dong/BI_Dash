/*
 * @Author: zhangzheng
 * @Date: 2025-12-05
 * @Description: Vue CSS 插件 - 用于处理 Vue 文件中的样式
 */
import type { Plugin } from "rollup";
import path from "path";

/**
 * Vue CSS 插件
 * 用于处理 Vue 文件中的样式块（<style>），将其转换为可打包的形式
 * 支持的样式格式：css, scss, sass, less, styl
 */
export function vueCssPlugin(): Plugin {
  return {
    name: "vue-css-plugin",

    /**
     * 解析模块 ID
     * 处理 Vue 文件的样式查询和样式文件导入
     */
    resolveId(id) {
      // 处理 Vue 文件的样式查询 (e.g., App.vue?vue&type=style&index=0&lang=scss)
      if (id.includes("?vue&type=style")) {
        return { id, external: false };
      }

      // 处理样式文件导入 (e.g., ./styles/index.scss)
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        return { id, external: false };
      }

      return null;
    },

    /**
     * 加载模块内容
     * 为样式文件返回空导出，但保留文件引用以便后续处理
     */
    load(id) {
      // 为样式文件返回空导出
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        // 返回空导出，样式将由 Vue 插件处理
        return "export default {};";
      }

      // 处理 Vue 文件的样式查询
      if (id.includes("?vue&type=style")) {
        // 返回空导出，样式将由 Vue 插件处理
        return "export default {};";
      }

      return null;
    },

    /**
     * 转换模块代码
     * 这里可以对样式代码进行进一步处理
     */
    transform(code, id) {
      // 对样式文件进行处理
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        // 可以在这里添加样式处理逻辑
        // 例如：添加 CSS 前缀、压缩等
        return null;
      }

      return null;
    },
  };
}

