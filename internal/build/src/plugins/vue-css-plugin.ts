import type { Plugin } from "rollup";

/**
 * 简单的 CSS 插件，用于处理 Vue 文件中的样式
 * 将 CSS 导入转换为空模块，避免构建错误
 */
export function vueCssPlugin(): Plugin {
  return {
    name: "vue-css-plugin",
    resolveId(id) {
      // 处理 Vue 文件的样式查询 - 直接标记为 external
      if (id.includes("?vue&type=style")) {
        return { id, external: true };
      }
      // 处理直接的样式文件导入 - 直接标记为 external
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        return { id, external: true };
      }
      return null;
    },
  };
}
