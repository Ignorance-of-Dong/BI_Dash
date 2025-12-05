/*
 * @Author: zhangzheng
 * @Date: 2025-12-05
 * @Description: 样式提取插件 - 用于从 Vue 文件中提取并打包样式
 */
import type { Plugin } from "rollup";
import path from "path";

/**
 * 样式提取插件
 * 用于处理 Vue 文件中的样式导入，将其转换为可打包的形式
 */
export function styleExtractorPlugin(): Plugin {
  const styleMap = new Map<string, string>();

  return {
    name: "style-extractor-plugin",

    resolveId(id) {
      // 处理 Vue 文件的样式查询
      if (id.includes("?vue&type=style")) {
        return { id, external: false };
      }
      // 处理样式文件导入
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        return { id, external: false };
      }
      return null;
    },

    load(id) {
      // 为样式文件返回空导出，但保留文件引用
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        return "export default {};";
      }
      return null;
    },

    transform(code, id) {
      // 记录样式导入
      if (/\.(css|scss|sass|less|styl)(\?|$)/.test(id)) {
        styleMap.set(id, code);
      }
      return null;
    },
  };
}

