/**
 * Rollup 插件：过滤空的 chunk
 *
 * 功能：
 * - 检测并移除在打包过程中生成的空 chunk
 * - 空 chunk 通常是只包含类型定义或重新导出的文件
 * - 减少构建产物的文件数量，提高构建效率
 *
 * 原理：
 * - 在 generateBundle 钩子中检查每个生成的文件
 * - 如果文件内容为空或只包含空白符，则删除该文件
 */

import type { Plugin } from 'rollup';

interface EmptyChunkFilterOptions {
  /** 是否输出详细日志 */
  verbose?: boolean;
  /** 是否删除空文件（false 时仅报告） */
  remove?: boolean;
}

export function emptyChunkFilterPlugin(
  options: EmptyChunkFilterOptions = {}
): Plugin {
  const { verbose = false, remove = true } = options;
  let removedCount = 0;

  return {
    name: 'empty-chunk-filter',

    generateBundle(outputOptions, bundle) {
      removedCount = 0;

      // 遍历所有生成的文件
      for (const [fileName, asset] of Object.entries(bundle)) {
        // 检查是否是代码文件（.js 或 .mjs）
        if (fileName.endsWith('.js') || fileName.endsWith('.mjs')) {
          const file = asset as any;

          // 获取文件内容
          const code = file.code || '';

          // 检查文件是否为空或只包含空白符和注释
          const trimmedCode = code
            .replace(/\/\*[\s\S]*?\*\//g, '') // 移除块注释
            .replace(/\/\/.*$/gm, '')          // 移除行注释
            .trim();

          // 如果文件内容为空
          if (!trimmedCode) {
            if (remove) {
              delete bundle[fileName];
              removedCount++;

              if (verbose) {
                console.warn(`[empty-chunk-filter] Removed empty chunk: ${fileName}`);
              }
            } else if (verbose) {
              console.warn(`[empty-chunk-filter] Found empty chunk: ${fileName}`);
            }
          }
        }
      }

      // 构建完成时输出统计信息
      if (removedCount > 0) {
        console.log(`[empty-chunk-filter] Total removed: ${removedCount} empty chunks`);
      }
    }
  };
}

