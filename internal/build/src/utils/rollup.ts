/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 11:40:36
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 16:35:42
 * @Description: Rollup 构建工具的实用函数集合
 */
import { fvbiPackage, getPackageDependencies } from "@factverse-bi/build-utils";
import { remove } from "fs-extra";
import path from "path";

import type { OutputOptions, RollupBuild } from "rollup";

/**
 * 生成外部依赖判断函数
 * @param options - 配置选项
 * @param options.full - 是否为完整模式，false 时会额外包含 @vue 和依赖包
 * @returns 返回一个函数，用于判断给定的模块 ID 是否为外部依赖
 */
export const generateExternal = async (options: { full: boolean }) => {
  // 获取当前包的依赖和对等依赖
  const { dependencies, peerDependencies } =
    getPackageDependencies(fvbiPackage);

  // 返回一个函数，用于 rollup 的 external 配置
  return (id: string) => {
    // 防止 node_modules 路径被打包进去
    // 这可能发生在 nodeResolve 插件解析模块时
    if (id.includes('node_modules') || id.includes('.pnpm')) {
      return true;
    }

    const packages: string[] = [...peerDependencies];
    // 非完整模式下，添加 @vue 和其他依赖包
    if (!options.full) {
      packages.push("@vue", ...dependencies);
    }
    // 检查模块 ID 是否匹配任何外部包
    return [...new Set(packages)].some(
      (pkg) => id === pkg || id.startsWith(`${pkg}/`)
    );
  };
};

/**
 * 将 Rollup 构建结果写入文件系统
 * @param bundle - Rollup 构建对象
 * @param options - 输出配置选项数组，支持多个输出目标
 */
export async function writeBundles(
  bundle: RollupBuild,
  options: OutputOptions[]
) {
  // 并行写入所有输出文件
  await Promise.all(options.map((option) => bundle.write(option)));

  // 清理构建过程中可能创建的 node_modules 目录
  for (const option of options) {
    if (option.dir) {
      const nodeModulesPath = path.join(option.dir, "node_modules");
      try {
        // 删除 node_modules 目录
        await remove(nodeModulesPath);
      } catch (error) {
        // 如果目录不存在，忽略错误
      }
    }
  }
}

/**
 * 格式化打包文件名
 * @param name - 文件基础名称
 * @param minify - 是否为压缩版本，true 时会在文件名中添加 .min 后缀
 * @param ext - 文件扩展名（如 js、css 等）
 * @returns 格式化后的完整文件名
 * @example
 * formatBundleFilename('bundle', true, 'js') // 返回 'bundle.min.js'
 * formatBundleFilename('bundle', false, 'js') // 返回 'bundle.js'
 */
export function formatBundleFilename(
  name: string,
  minify: boolean,
  ext: string
) {
  // 根据 minify 参数决定是否添加 .min 后缀
  return `${name}${minify ? ".min" : ""}.${ext}`;
}
