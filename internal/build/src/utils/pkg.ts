/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 11:40:24
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 11:46:04
 * @Description:
 */
import { PKG_NAME, PKG_PREFIX } from "@factverse-bi/build-constants";
import { buildConfig } from "../build-info";

import type { Module } from "../build-info";

/** used for type generator */
export const pathRewriter = (module: Module) => {
  const config = buildConfig[module];

  return (id: string) => {
    id = id.replaceAll(`${PKG_PREFIX}/theme`, `${PKG_NAME}/theme`);
    id = id.replaceAll(`${PKG_PREFIX}/`, `${config.bundle.path}/`);
    return id;
  };
};
