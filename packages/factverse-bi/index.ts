import installer, { componentsAboutCategory } from "./defaults";

/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:15:25
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-20 14:08:40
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
export { componentsAboutCategory };

export const install = installer.install;
export default install;
