/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 11:40:15
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 18:51:33
 * @Description:
 */
import { run } from "./process";

import type { TaskFunction } from "gulp";
import { buildRoot } from "../../../build-utils/src/paths";

export const withTaskName = <T extends TaskFunction>(name: string, fn: T) =>
  Object.assign(fn, { displayName: name });

export const runTask = (name: string) =>
  withTaskName(`shellTask:${name}`, () =>
    run(`pnpm run start ${name}`, buildRoot)
  );
