/**
 * Package.json 验证任务
 * 在打包流程完成后验证生成的 package.json 文件
 */

import { readFile } from "fs/promises";
import path from "path";
import chalk from "chalk";
import { fvbiOutput } from "../../../build-utils/src/paths";

import type { TaskFunction } from "gulp";

interface PackageJson {
  name?: string;
  version?: string;
  description?: string;
  keywords?: string[];
  homepage?: string;
  bugs?: { url: string };
  repository?: { type: string; url: string };
  publishConfig?: { access: string };
  main?: string;
  module?: string;
  types?: string;
  typings?: string;
  exports?: Record<string, any>;
  style?: string;
  sideEffects?: string[];
  files?: string[];
  peerDependencies?: Record<string, string>;
  dependencies?: Record<string, string>;
}

const REQUIRED_FIELDS = [
  "name",
  "version",
  "description",
  "main",
  "module",
  "types",
  "exports",
  "files",
];

const RECOMMENDED_FIELDS = [
  "keywords",
  "homepage",
  "bugs",
  "repository",
  "publishConfig",
  "style",
  "sideEffects",
];

async function verifyPackageJson(pkgPath: string): Promise<boolean> {
  try {
    console.log(chalk.cyan(`\nVerifying package.json at: ${pkgPath}\n`));

    const content = await readFile(pkgPath, "utf-8");
    const pkg: PackageJson = JSON.parse(content);

    let isValid = true;
    const issues: string[] = [];

    // 检查必需字段
    console.log(chalk.bold("Required Fields:"));
    for (const field of REQUIRED_FIELDS) {
      if (pkg[field as keyof PackageJson]) {
        console.log(chalk.green(`  ✓ ${field}`));
      } else {
        console.log(chalk.red(`  ✗ ${field} (missing)`));
        issues.push(`Missing required field: ${field}`);
        isValid = false;
      }
    }

    // 检查推荐字段
    console.log(chalk.bold("\nRecommended Fields:"));
    for (const field of RECOMMENDED_FIELDS) {
      if (pkg[field as keyof PackageJson]) {
        console.log(chalk.green(`  ✓ ${field}`));
      } else {
        console.log(chalk.yellow(`  ⚠ ${field} (missing)`));
      }
    }

    // 检查 exports 字段的完整性
    if (pkg.exports) {
      console.log(chalk.bold("\nExports Configuration:"));
      const exportKeys = Object.keys(pkg.exports);
      console.log(chalk.cyan(`  Found ${exportKeys.length} export entries:`));
      for (const key of exportKeys) {
        console.log(chalk.green(`    ✓ ${key}`));
      }

      // 验证关键导出
      const requiredExports = [".", "./es", "./lib"];
      for (const exp of requiredExports) {
        if (!pkg.exports[exp]) {
          issues.push(`Missing export: ${exp}`);
          isValid = false;
        }
      }
    }

    // 检查 files 字段
    if (pkg.files && Array.isArray(pkg.files)) {
      console.log(chalk.bold("\nIncluded Files:"));
      for (const file of pkg.files) {
        console.log(chalk.green(`  ✓ ${file}`));
      }
    }

    // 输出结果
    console.log(chalk.bold("\n" + "=".repeat(50)));
    if (isValid) {
      console.log(chalk.bold.green("✓ Package.json verification passed!"));
    } else {
      console.log(chalk.bold.red("✗ Package.json verification failed!"));
      console.log(chalk.red("\nIssues found:"));
      for (const issue of issues) {
        console.log(chalk.red(`  - ${issue}`));
      }
    }
    console.log("=".repeat(50) + "\n");

    return isValid;
  } catch (error) {
    console.error(chalk.red(`Error verifying package.json: ${error}`));
    return false;
  }
}

export const verifyPackage: TaskFunction = async (done) => {
  try {
    const pkgPath = path.resolve(fvbiOutput, "package.json");
    console.log(chalk.cyan("\n=== Starting Package Verification ===\n"));

    const isValid = await verifyPackageJson(pkgPath);

    if (!isValid) {
      const error = new Error("Package.json verification failed!");
      console.error(
        chalk.red("\n✗ Verification failed, calling done with error\n")
      );
      done(error);
      return;
    }

    console.log(
      chalk.green("\n✓ Package verification completed successfully\n")
    );
    done();
  } catch (error) {
    console.error(
      chalk.red(`\n✗ Unexpected error during verification: ${error}\n`)
    );
    done(error as Error);
  }
};
