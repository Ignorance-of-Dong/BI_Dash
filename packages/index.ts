/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 14:21:18
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 14:02:57
 * @Description:
 */
import installer from "./factverse-bi/defaults";

export * from "@factverse-bi/components";
export * from "@factverse-bi/editor";
export * from "@factverse-bi/utils";
export * from "@factverse-bi/hooks";
export * from "@factverse-bi/directives";
export * from "@factverse-bi/themes";
export * from "@factverse-bi/store";
export * from "@factverse-bi/constants";

export const install = installer.install;
export default install;
