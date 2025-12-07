/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 19:23:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 17:31:23
 * @Description: 项目路径配置文件，定义了项目中各个目录和包的路径常量
 */
import { resolve } from "path";

// ============ 项目根路径和主要目录 ============
/** 项目根目录 */
export const projRoot = resolve(__dirname, "..", "..", "..");
/** packages 目录 */
export const pkgRoot = resolve(projRoot, "packages");
/** 组件库目录 */
export const compRoot = resolve(pkgRoot, "components");
/** 主题目录 */
export const themeRoot = resolve(pkgRoot, "themes");
/** hooks 目录 */
export const hookRoot = resolve(pkgRoot, "hooks");
/** 国际化/多语言目录 */
export const localeRoot = resolve(pkgRoot, "locale");
/** 指令目录 */
export const directiveRoot = resolve(pkgRoot, "directives");
/** FactVerse BI 主包目录 */
export const fvbiRoot = resolve(pkgRoot, "factverse-bi");
/** 工具函数库目录 */
export const utilRoot = resolve(pkgRoot, "utils");
/** 状态管理目录 */
export const storeRoot = resolve(pkgRoot, "store");
/** 编辑器目录 */
export const editorRoot = resolve(pkgRoot, "editor");
/** 预览目录 */
export const previewRoot = resolve(pkgRoot, "preview");
/** 构建工具目录 */
export const buildRoot = resolve(projRoot, "internal", "build");

// ============ 开发相关目录 ============
/** 游乐场/演示目录 */
export const playRoot = resolve(projRoot, "play");

// ============ 输出目录 ============
/** 构建输出目录：/dist */
export const buildOutput = resolve(projRoot, "dist");
/** FactVerse BI 构建输出目录：/dist/factverse-bi */
export const fvbiOutput = resolve(buildOutput, "factverse-bi");

// ============ package.json 文件路径 ============
/** 项目根 package.json */
export const projPackage = resolve(projRoot, "package.json");
/** 组件库 package.json */
export const compPackage = resolve(compRoot, "package.json");
/** 主题 package.json */
export const themePackage = resolve(themeRoot, "package.json");
/** hooks package.json */
export const hookPackage = resolve(hookRoot, "package.json");
/** 国际化 package.json */
export const localePackage = resolve(localeRoot, "package.json");
/** 指令 package.json */
export const directivePackage = resolve(directiveRoot, "package.json");
/** FactVerse BI package.json */
export const fvbiPackage = resolve(fvbiRoot, "package.json");
/** 工具库 package.json */
export const utilPackage = resolve(utilRoot, "package.json");
/** 状态管理 package.json */
export const storePackage = resolve(storeRoot, "package.json");
/** 编辑器 package.json */
export const editorPackage = resolve(editorRoot, "package.json");
/** 预览 package.json */
export const previewPackage = resolve(previewRoot, "package.json");

// ============ 路径规范化工具 ============
/** Windows 路径反斜杠正则表达式 */
const windowsSlashRE = /\\/g;
/**
 * 规范化路径，将反斜杠转换为正斜杠
 * 这对于确保不同平台间的路径格式一致性很有用
 * @param p - 需要规范化的路径字符串
 * @returns 规范化后的路径字符串（使用正斜杠）
 */
export function normalizePath(p: string): string {
  // 在 Windows 平台上，将反斜杠替换为正斜杠
  if (typeof process !== "undefined" && process.platform === "win32") {
    return p.replace(windowsSlashRE, "/");
  }
  return p;
}
