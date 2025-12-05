/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 19:23:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 17:31:23
 * @Description:
 */
import { resolve } from "path";

export const projRoot = resolve(__dirname, "..", "..", "..");
export const pkgRoot = resolve(projRoot, "packages");
export const compRoot = resolve(pkgRoot, "components");
export const themeRoot = resolve(pkgRoot, "themes");
export const hookRoot = resolve(pkgRoot, "hooks");
export const localeRoot = resolve(pkgRoot, "locale");
export const directiveRoot = resolve(pkgRoot, "directives");
export const fvbiRoot = resolve(pkgRoot, "factverse-bi");
export const utilRoot = resolve(pkgRoot, "utils");
export const storeRoot = resolve(pkgRoot, "store");
export const editorRoot = resolve(pkgRoot, "editor");
export const previewRoot = resolve(pkgRoot, "preview");
export const buildRoot = resolve(projRoot, "internal", "build");

// Play
export const playRoot = resolve(projRoot, "play");

/** `/dist` */
export const buildOutput = resolve(projRoot, "dist");
/** `/dist/factverse-bi` */
export const fvbiOutput = resolve(buildOutput, "factverse-bi");

export const projPackage = resolve(projRoot, "package.json");
export const compPackage = resolve(compRoot, "package.json");
export const themePackage = resolve(themeRoot, "package.json");
export const hookPackage = resolve(hookRoot, "package.json");
export const localePackage = resolve(localeRoot, "package.json");
export const directivePackage = resolve(directiveRoot, "package.json");
export const fvbiPackage = resolve(fvbiRoot, "package.json");
export const utilPackage = resolve(utilRoot, "package.json");
export const storePackage = resolve(storeRoot, "package.json");
export const editorPackage = resolve(editorRoot, "package.json");
export const previewPackage = resolve(previewRoot, "package.json");

const windowsSlashRE = /\\/g;
/**
 * Normalize a path to use forward slashes.
 * This is useful for ensuring consistent path formatting across different platforms.
 */
export function normalizePath(p: string): string {
  if (typeof process !== "undefined" && process.platform === "win32") {
    return p.replace(windowsSlashRE, "/");
  }
  return p;
}
