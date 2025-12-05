/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 11:24:54
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 15:06:45
 * @Description:
 */
import path from "path";
import { existsSync } from "fs";
import consola from "consola";
import chalk from "chalk";
import {
  ensureDir,
  errorAndExit,
  projRoot,
  writeJson,
} from "@factverse-bi/build-utils";

const pathOutput = path.resolve(__dirname, "..", "dist");
const pathDest = path.resolve(pathOutput, "contributors.json");

async function main() {
  await ensureDir(pathOutput);

  let contributors: Record<string, any> = {};
  if (process.env.DEV) {
    if (existsSync(pathDest)) return;
    contributors = {};
  } else {
    // TODO: Implement contributor fetching logic
    contributors = {};
  }

  await writeJson(pathDest, contributors);
  consola.success(chalk.green("Contributors generated"));
}

main();
