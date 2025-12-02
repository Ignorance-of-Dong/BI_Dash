import path from "path";
import { copyFile, mkdir } from "fs/promises";
import { copy } from "fs-extra";
import { parallel, series } from "gulp";
import {
  buildOutput,
  fvbiOutput,
  fvbiPackage,
  projRoot,
} from "@factverse-bi/build-utils";
import { buildConfig, run, runTask, withTaskName } from "./src";

import type { TaskFunction } from "gulp";
import type { Module } from "./src";

export const copyFiles = () =>
  Promise.all([
    copyFile(fvbiPackage, path.join(fvbiOutput, "package.json")),
    copyFile(
      path.resolve(projRoot, "README.md"),
      path.resolve(fvbiOutput, "README.md")
    ),
    copyFile(
      path.resolve(projRoot, "typings", "env.d.ts"),
      path.resolve(fvbiOutput, "env.d.ts")
    ),
  ]);

export const copyTypesDefinitions: TaskFunction = (done) => {
  const src = path.resolve(buildOutput, "types", "packages");
  const copyTypes = (module: Module) =>
    withTaskName(`copyTypes:${module}`, () =>
      copy(src, buildConfig[module].output.path, { recursive: true })
    );

  return parallel(copyTypes("esm"), copyTypes("cjs"))(done);
};

export const copyFullStyle = async () => {
  await mkdir(path.resolve(fvbiOutput, "dist"), { recursive: true });
  // If you have theme-chalk, copy it here
  // await copyFile(
  //   path.resolve(fvbiOutput, 'theme-chalk/index.css'),
  //   path.resolve(fvbiOutput, 'dist/index.css')
  // )
};

export default series(
  withTaskName("clean", () => run("pnpm run clean")),
  withTaskName("createOutput", () => mkdir(fvbiOutput, { recursive: true })),

  parallel(
    runTask("buildModules"),
    runTask("buildFullBundle"),
    runTask("generateTypesDefinitions"),
    // If you have theme-chalk, uncomment this
    // series(
    //   withTaskName('buildThemeChalk', () =>
    //     run('pnpm run -C packages/themes build')
    //   ),
    //   copyFullStyle
    // )
    copyFullStyle
  ),

  parallel(copyTypesDefinitions, copyFiles)
);

export * from "./src";
