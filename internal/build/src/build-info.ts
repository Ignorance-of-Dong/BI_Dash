import path from "path";
import { fvbiOutput } from "@factverse-bi/build-utils";
import { PKG_NAME } from "@factverse-bi/build-constants";

export type Module = "esm" | "cjs";
export const modules = ["esm", "cjs"] as const;
export const target = "es2020"; // 支持 bigint

export interface BuildInfo {
  module: "ESNext" | "CommonJS";
  format: "esm" | "cjs";
  ext: "mjs" | "js";
  output: {
    /** e.g: `es` */
    name: string;
    /** e.g: `dist/factverse-bi/es` */
    path: string;
  };

  bundle: {
    /** e.g: `factverse-bi/es` */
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
