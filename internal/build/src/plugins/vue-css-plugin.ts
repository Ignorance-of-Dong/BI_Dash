/*
 * @Author: zhangzheng
 * @Date: 2025-12-05
 * @Description: Vue CSS 插件 - 用于处理 Vue 文件中的样式
 */
import type { Plugin } from "rollup";
import path from "path";

/**
 * Vue CSS 插件
 * 用于处理 Vue 文件中的样式块（<style>），去除样式导入
 * 支持的样式格式：css, scss, sass, less, styl
 */
export function vueCssPlugin(): Plugin {
  return {
    name: "vue-css-plugin",

    /**
     * 解析模块 ID
     * 拦截 Vue 文件的样式查询和样式文件导入，将其标记为外部模块
     */
    resolveId(id) {
      // 拦截 Vue 文件的样式查询 (e.g., App.vue?vue&type=style&index=0&lang=scss)
      // 标记为外部模块，防止其被加载和打包
      if (id.includes("?vue&type=style")) {
        return { id, external: true };
      }

      // 拦截样式文件导入 (e.g., ./styles/index.scss)
      // 标记为外部模块，防止其被加载和打包
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        return { id, external: true };
      }

      return null;
    },

    /**
     * 加载模块内容
     * 对于样式文件和 Vue 样式查询，返回空导出以去除样式导入
     */
    load(id) {
      // 对样式文件返回空导出，去除样式导入
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        // 返回空导出，去除样式导入
        return "export default {};";
      }

      // 处理 Vue 文件的样式查询
      if (id.includes("?vue&type=style")) {
        // 返回空导出，去除样式导入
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

