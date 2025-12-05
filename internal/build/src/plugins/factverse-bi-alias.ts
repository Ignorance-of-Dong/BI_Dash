/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 19:25:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 17:12:45
 * @Description:
 *   Rollup 插件：统一源码与发布包的导入前缀，避免在产物中残留工作区别名。
 *   - 将源码中的 @factverse-bi/theme 重写为发布包名 factverse-bi/theme
 *   - 并标记为 external，避免被 rollup 打入 bundle
 *
 *   示例：
 *     import "@factverse-bi/theme/index.css"
 *     // 重写为
 *     import "factverse-bi/theme/index.css"
 */
import { PKG_NAME, PKG_PREFIX } from "@factverse-bi/build-constants";
import type { Plugin } from "rollup";

export function FactVerseBIAlias(): Plugin {
  // 主题资源目录常量（示例：theme）
  const THEME_CHALK = "theme";
  // 源码中的导入前缀：@factverse-bi/theme
  const sourceThemeChalk = `${PKG_PREFIX}/${THEME_CHALK}` as const;
  // 产物中的导入前缀：factverse-bi/theme
  const bundleThemeChalk = `${PKG_NAME}/${THEME_CHALK}` as const;

  // 返回一个标准 Rollup 插件对象
  return {
    name: "factverse-bi-alias-plugin",
    resolveId(id) {
      if (!id.startsWith(sourceThemeChalk)) return;
      return {
        id: id.replaceAll(sourceThemeChalk, bundleThemeChalk),
        external: "absolute",
      };
    },
  };
}
