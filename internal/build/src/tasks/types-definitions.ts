/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 19:26:36
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 18:50:13
 * @Description:
 */
import path from "path";
import { readFile, writeFile } from "fs/promises";
import glob from "fast-glob";
import { buildOutput, normalizePath } from "../../../build-utils/src/paths";
import { pathRewriter, run } from "../utils";
import { copy, remove } from "fs-extra";

export const generateTypesDefinitions = async () => {
  await run(
    "npx vue-tsc -p tsconfig.web.json --declaration --emitDeclarationOnly --declarationDir dist/types"
  );
  const typesDir = path.join(buildOutput, "types", "packages");
  const filePaths = await glob(`**/*.d.ts`, {
    cwd: typesDir,
    absolute: true,
  });
  const rewriteTasks = filePaths.map(async (filePath) => {
    const content = await readFile(filePath, "utf8");
    await writeFile(filePath, pathRewriter("esm")(content), "utf8");
  });
  await Promise.all(rewriteTasks);
  const sourceDir = path.join(typesDir, "factverse-bi");
  await copy(sourceDir, typesDir);
  await remove(sourceDir);
};
