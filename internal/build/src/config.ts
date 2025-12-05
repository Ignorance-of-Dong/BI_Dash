/**
 * 构建系统配置
 */

export interface BuildConfig {
  // 是否启用详细日志
  verbose: boolean;
  // 是否跳过类型定义生成
  skipTypes: boolean;
  // 是否跳过样式复制
  skipStyles: boolean;
  // 并行构建的最大任务数
  maxConcurrency: number;
  // 是否生成 Source Map
  sourceMap: boolean;
  // 是否压缩输出
  minify: boolean;
}

export const defaultConfig: BuildConfig = {
  verbose: process.env.DEBUG === "*" || process.env.VERBOSE === "true",
  skipTypes: process.env.SKIP_TYPES === "true",
  skipStyles: process.env.SKIP_STYLES === "true",
  maxConcurrency: parseInt(process.env.MAX_CONCURRENCY || "4", 10),
  sourceMap: process.env.SOURCE_MAP !== "false",
  minify: process.env.MINIFY !== "false",
};

export function getBuildConfig(): BuildConfig {
  return defaultConfig;
}

