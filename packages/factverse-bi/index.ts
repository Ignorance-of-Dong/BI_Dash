import installer, { componentsAboutCategory } from "./defaults";

/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:15:25
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 18:29:00
 * @Description: FactVerse BI
 */
export * from "@factverse-bi/components";
export * from "@factverse-bi/resolver";
export * from "@factverse-bi/editor";
export * from "@factverse-bi/utils";
export * from "@factverse-bi/hooks";
export * from "@factverse-bi/directives";
export * from "@factverse-bi/themes";
export * from "@factverse-bi/store";
export * from "@factverse-bi/constants";
export * from "@factverse-bi/preview";
export * from "@factverse-bi/locale";
export { componentsAboutCategory };

export const install = installer.install;
export default install;
