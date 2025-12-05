/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 19:13:51
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 18:32:32
 * @Description:
 */
import path from "path";
import { copyFile, mkdir } from "fs/promises";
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
  const src = path.resolve(buildOutput, "types", "packages");
  const copyTypes = (module: Module) =>
    withTaskName(`copyTypes:${module}`, () =>
      copy(src, buildConfig[module].output.path, { recursive: true })
    );

  return parallel(copyTypes("esm"), copyTypes("cjs"))(done);
};

export const copyFullStyle = async () => {
  await mkdir(path.resolve(fvbiOutput, "dist"), { recursive: true });
  await copyFile(
    path.resolve(fvbiOutput, "theme/index.css"),
    path.resolve(fvbiOutput, "dist/index.css")
  );
};

export default series(
  withTaskName("clean", () => run("pnpm run clean")),
  withTaskName("createOutput", () => mkdir(fvbiOutput, { recursive: true })),

  parallel(
    runTask("buildModules"),
    // runTask("buildFullBundle"),
    // runTask("generateTypesDefinitions"),
    series(
      withTaskName("buildThemeChalk", () =>
        run("pnpm run -C packages/themes build")
      ),
      copyFullStyle
    )
  ),

  parallel(copyTypesDefinitions, copyFiles),

  // 验证生成的 package.json
  withTaskName("verifyPackage", verifyPackage),

  // 确保构建完成后进程立即退出
  withTaskName("exitProcess", async (done) => {
    try {
      console.log("\n=== Build completed, cleaning up and exiting ===\n");

      // 清理所有事件监听器
      process.removeAllListeners("exit");
      process.removeAllListeners("SIGINT");
      process.removeAllListeners("SIGTERM");

      // 关闭标准输入/输出流
      if (process.stdin) {
        process.stdin.destroy();
      }

      // 调用 done 回调
      done();

      // 延迟退出以确保所有日志都被输出
      await new Promise((resolve) => setTimeout(resolve, 100));

      // 强制退出进程
      process.exit(0);
    } catch (error) {
      console.error("Error during exit process:", error);
      done(error as Error);
      process.exit(1);
    }
  })
);

export * from "./src";
