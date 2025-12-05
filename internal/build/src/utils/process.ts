/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 11:40:06
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 18:52:26
 * @Description:
 */
import { spawn } from "child_process";
import chalk from "chalk";
import consola from "consola";
import { projRoot } from "../../../build-utils/src/paths";

export const run = async (command: string, cwd: string = projRoot) =>
  new Promise<void>((resolve, reject) => {
    const [cmd, ...args] = command.split(" ");
    consola.info(`run: ${chalk.green(`${cmd} ${args.join(" ")}`)}`);
    const app = spawn(cmd, args, {
      cwd,
      stdio: "inherit",
      shell: process.platform === "win32",
    });

    let isResolved = false;
    const onProcessExit = () => {
      if (!isResolved && app && !app.killed) {
        app.kill("SIGHUP");
      }
    };

    app.on("close", (code) => {
      isResolved = true;
      process.removeListener("exit", onProcessExit);

      if (code === 0) {
        resolve();
      } else {
        reject(
          new Error(`Command failed. \n Command: ${command} \n Code: ${code}`)
        );
      }
    });

    app.on("error", (error) => {
      isResolved = true;
      process.removeListener("exit", onProcessExit);
      reject(error);
    });

    process.on("exit", onProcessExit);
  });
