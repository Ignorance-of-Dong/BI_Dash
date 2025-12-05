/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 19:25:27
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 18:54:57
 * @Description:
 */
import path from "path";
import { PKG_NAME } from "@factverse-bi/build-constants";

import type { ModuleFormat } from "rollup";
import { fvbiOutput } from "../../build-utils/src/paths";

export const modules = ["esm", "cjs"] as const;
export type Module = (typeof modules)[number];
export interface BuildInfo {
  module: "ESNext" | "CommonJS";
  format: ModuleFormat;
  ext: "mjs" | "cjs" | "js";
  output: {
    /** e.g: `es` */
    name: string;
    /** e.g: `dist/element-plus/es` */
    path: string;
  };

  bundle: {
    /** e.g: `element-plus/es` */
    path: string;
  };
}
export const buildConfig: Record<Module, BuildInfo> = {
  esm: {
    module: "ESNext",
    format: "esm",
    ext: "mjs",
    output: {
      name: "es",
      path: path.resolve(fvbiOutput, "es"),
    },
    bundle: {
      path: `${PKG_NAME}/es`,
    },
  },
  cjs: {
    module: "CommonJS",
    format: "cjs",
    ext: "js",
    output: {
      name: "lib",
      path: path.resolve(fvbiOutput, "lib"),
    },
    bundle: {
      path: `${PKG_NAME}/lib`,
    },
  },
};
export const buildConfigEntries = Object.entries(
  buildConfig
) as BuildConfigEntries;

export type BuildConfig = typeof buildConfig;
export type BuildConfigEntries = [Module, BuildInfo][];

export const target = "es2018";
