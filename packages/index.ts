/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 14:21:18
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-25 14:21:21
 * @Description:
 */
import installer, { componentsAboutCategory } from "./factverse-bi/defaults.ts";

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
