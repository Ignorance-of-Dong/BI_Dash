/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 11:40:36
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 16:35:42
 * @Description:
 */
import { fvbiPackage, getPackageDependencies } from "@factverse-bi/build-utils";
import { remove } from "fs-extra";
import path from "path";

import type { OutputOptions, RollupBuild } from "rollup";

export const generateExternal = async (options: { full: boolean }) => {
  const { dependencies, peerDependencies } =
    getPackageDependencies(fvbiPackage);

  return (id: string) => {
    const packages: string[] = [...peerDependencies];
    if (!options.full) {
      packages.push("@vue", ...dependencies);
    }

    return [...new Set(packages)].some(
      (pkg) => id === pkg || id.startsWith(`${pkg}/`)
    );
  };
};

export async function writeBundles(
  bundle: RollupBuild,
  options: OutputOptions[]
) {
  await Promise.all(options.map((option) => bundle.write(option)));

  // Clean up node_modules directories that may have been created during bundling
  for (const option of options) {
    if (option.dir) {
      const nodeModulesPath = path.join(option.dir, "node_modules");
      try {
        await remove(nodeModulesPath);
      } catch (error) {
        // Ignore if directory doesn't exist
      }
    }
  }
}

export function formatBundleFilename(
  name: string,
  minify: boolean,
  ext: string
) {
  return `${name}${minify ? ".min" : ""}.${ext}`;
}
