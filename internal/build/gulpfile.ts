/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 19:13:51
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 18:32:32
 * @Description:
 */
import path from "path";
import { copyFile, mkdir, readFile, writeFile } from "fs/promises";
import { copy } from "fs-extra";
import { parallel, series } from "gulp";
import { buildConfig, run, runTask, withTaskName, verifyPackage } from "./src";

import type { TaskFunction } from "gulp";
import type { Module } from "./src";
import {
  buildOutput,
  fvbiOutput,
  fvbiPackage,
  projRoot,
} from "../build-utils/src/paths";

export const copyFiles = () =>
  Promise.all([
    copyFile(fvbiPackage, path.join(fvbiOutput, "package.json")),
    copyFile(
      path.resolve(projRoot, "README.md"),
      path.resolve(fvbiOutput, "README.md")
    ),
    copyFile(
      path.resolve(projRoot, "typings", "global.d.ts"),
      path.resolve(fvbiOutput, "global.d.ts")
    ),
    copyFile(
      path.resolve(projRoot, "LICENSE"),
      path.resolve(fvbiOutput, "LICENSE")
    ),
  ]);

export const copyTypesDefinitions: TaskFunction = (done) => {
  const src = path.resolve(buildOutput, "types");

  // Check if types directory exists before copying
  const copyTypes = (module: Module) =>
    withTaskName(`copyTypes:${module}`, () =>
      copy(src, buildConfig[module].output.path).catch((error: any) => {
        if (error.code === 'ENOENT') {
          console.warn(`Warning: Types directory not found at ${src}, skipping copy`);
          return Promise.resolve();
        }
        throw error;
      })
    );

  return parallel(copyTypes("esm"), copyTypes("cjs"))(done);
};

export const copyFullStyle = async () => {
  const themeSourcePath = path.resolve(fvbiOutput, "theme");
  const esThemePath = path.resolve(fvbiOutput, "es", "theme");
  const libThemePath = path.resolve(fvbiOutput, "lib", "theme");

  // Copy theme folder to es and lib
  await copy(themeSourcePath, esThemePath);
  await copy(themeSourcePath, libThemePath);

  // Add theme import to es/index.mjs
  const esIndexPath = path.resolve(fvbiOutput, "es", "index.mjs");
  const esIndexContent = await readFile(esIndexPath, "utf-8");
  const esThemeImport = "import './theme/index.css';\n";
  if (!esIndexContent.includes("import './theme/index.css'")) {
    await writeFile(esIndexPath, esThemeImport + esIndexContent);
  }

  // Add theme import to lib/index.js
  const libIndexPath = path.resolve(fvbiOutput, "lib", "index.js");
  const libIndexContent = await readFile(libIndexPath, "utf-8");
  const libThemeImport = "require('./theme/index.css');\n";
  if (!libIndexContent.includes("require('./theme/index.css')")) {
    await writeFile(libIndexPath, libThemeImport + libIndexContent);
  }
};

export default series(
  

  series(
    withTaskName("clean", () => run("pnpm run clean")),
  withTaskName("createOutput", () => mkdir(fvbiOutput, { recursive: true })),
    runTask("buildModules"),
    // runTask("buildFullBundle"),
    runTask("generateTypesDefinitions"),
    series(
      withTaskName("buildThemeChalk", () =>
        run("pnpm run -C packages/themes build")
      ),
      copyFullStyle
    )
  ),
  parallel(copyTypesDefinitions, copyFiles),

  // 验证生成的 package.json
  // withTaskName("verifyPackage", verifyPackage),
);

export * from "./src";
