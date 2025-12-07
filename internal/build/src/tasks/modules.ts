// ============================================================================
// 模块打包任务配置文件
// 功能：使用 Rollup 进行 Vue 组件、样式和静态资源的打包构建
// ============================================================================

// 路径和文件系统相关
import path from "path";
import { series } from "gulp";
import { rollup } from "rollup";

// Vue 和 JSX 编译插件
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import VueMacros from "unplugin-vue-macros/rollup";

// Rollup 官方插件
import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import esbuild from "rollup-plugin-esbuild";
import progress from "rollup-plugin-progress2";

// 工具库
import glob from "fast-glob";
import { copy, ensureDir } from "fs-extra";
import chalk from "chalk"; // 控制台输出着色

// 项目内部工具和插件
import { generateExternal, withTaskName, writeBundles } from "../utils";
import { FactVerseBIAlias } from "../plugins/factverse-bi-alias";
import { jsonPlugin } from "../plugins/json-plugin";
import { vueCssPlugin } from "../plugins/vue-css-plugin";
import { styleExtractorPlugin } from "../plugins/style-extractor-plugin";
import { ImagesAssetPlugin } from "../plugins/images-asset-plugin";
import { emptyChunkFilterPlugin } from "../plugins/empty-chunk-filter";
import { buildConfigEntries, target } from "../build-info";

// 类型定义
import type { TaskFunction } from "gulp";
import type { OutputOptions, Plugin } from "rollup";

// 路径常量
import { fvbiRoot, pkgRoot, projRoot } from "../../../build-utils/src/paths";
import { excludeFiles } from "@factverse-bi/build-utils";
import { fvbiOutput } from "@factverse-bi/build-utils";

// ============================================================================
// Rollup 插件配置
// 用于处理 Vue 组件、样式、资源和代码转译
// ============================================================================
const plugins: Plugin[] = [
  // 进度条插件：显示构建进度
  progress({
    clearLine: false // 可选：打包完成后不清除进度行，方便查看历史
  }),

  // JSON 文件处理插件
  jsonPlugin(),

  // Vue CSS 处理插件
  vueCssPlugin(),

  // 图片资源处理插件
  ImagesAssetPlugin(),

  // FactVerse BI 别名解析插件
  FactVerseBIAlias(),

  // Vue 宏处理插件（支持 Vue 3 特性）
  VueMacros({
    setupComponent: false, // 禁用 setup 组件语法
    setupSFC: false,       // 禁用 setup SFC 语法
    plugins: {
      // Vue 编译器配置
      vue: vue({
        isProduction: true, // 生产环境模式
        template: {
          compilerOptions: {
            hoistStatic: false,   // 禁用静态提升优化
            cacheHandlers: false, // 禁用事件处理器缓存
          },
        },
      }),
      // Vue JSX 支持
      vueJsx: vueJsx(),
    },
  }),

  // 模块解析插件：解析 node_modules 中的模块
  nodeResolve({
    extensions: [".mjs", ".js", ".json", ".ts"],
    // 排除应该保持为外部依赖的包，防止生成 node_modules 路径
    exclude: [
      'ramda',
      '@element-plus',
      '@element-plus/icons-vue',
      'vue',
      '@vue',
      'pinia',
      'mitt',
      'echarts',
      'echarts-gl',
      'echarts-liquidfill',
      'vue-echarts',
      'axios',
      'lodash-unified',
      'mathjs',
      'vuedraggable',
      'vue-i18n',
      'element-plus'
    ],
    preferBuiltins: false,
    modulesOnly: true,
  }),

  // CommonJS 模块转换插件
  commonjs(),

  // ESBuild 转译插件：将 TypeScript 和现代 JS 转译为目标版本
  esbuild({
    sourceMap: true, // 生成 source map
    target,          // 目标 JS 版本
    loaders: {
      ".vue": "ts",      // Vue 文件按 TypeScript 处理
      ".css": "text",    // CSS 文件作为文本处理
      ".scss": "text",   // SCSS 文件作为文本处理
      ".sass": "text",   // SASS 文件作为文本处理
      ".less": "text",   // LESS 文件作为文本处理
      ".styl": "text",   // Stylus 文件作为文本处理
    },
  }),

  // 空 chunk 过滤插件：移除构建过程中生成的空文件
  emptyChunkFilterPlugin(),
];

/**
 * 打包模块组件
 *
 * 功能：
 * - 扫描并收集所有 Vue 组件、TypeScript/JavaScript 文件和样式文件
 * - 使用 Rollup 进行模块化打包
 * - 输出多种格式（ESM、CommonJS 等）的构建产物
 * - 保留原始模块结构（preserveModules）
 *
 * 输入文件：
 * - Vue 单文件组件 (*.vue)
 * - TypeScript/JavaScript 文件 (*.ts, *.js)
 * - 样式文件 (*.css, *.scss, *.sass, *.less, *.styl)
 *
 * 输出：
 * - 多格式构建产物（由 buildConfigEntries 定义）
 * - 保持原始目录结构
 * - 包含 source map 用于调试
 */
async function buildModulesComponents() {
  // 使用 glob 模式收集所有需要打包的文件
  const input = excludeFiles(
    await glob(['**/*.{js,ts,vue}', '!**/style/(index|css).{js,ts,vue}'], {
        cwd: pkgRoot,      // 以包根目录为工作目录
        absolute: true,    // 返回绝对路径
        onlyFiles: true,   // 只返回文件，不返回目录
      }
    )
  );

  // 使用 Rollup 进行打包

  const bundle = await rollup({
    input,
    plugins,
    // 声明外部依赖，不打包到产物中
    external: await generateExternal({ full: false }),
    // 树摇配置：移除未使用的代码
    treeshake: { moduleSideEffects: false },
  });

  // 将打包结果写入多个输出格式
  await writeBundles(
    bundle,
    buildConfigEntries.map(([module, config]): OutputOptions => {
      return {
        format: config.format,              // 输出格式（esm、cjs 等）
        dir: config.output.path,            // 输出目录
        exports: module === "cjs" ? "named" : undefined, // CommonJS 导出方式
        preserveModules: true,              // 保留原始模块结构
        preserveModulesRoot: pkgRoot,       // 模块根目录
        sourcemap: false,                    // 生成 source map
        entryFileNames: `[name].${config.ext}`, // 入口文件命名规则
      };
    })
  );
}



/**
 * 复制静态资源文件到输出目录
 *
 * 功能：
 * - 复制图片等静态资源到构建输出目录
 * - 支持的资源类型：svg, png, jpg, jpeg, gif, webp
 * - 自动过滤不需要的文件（package.json、node_modules）
 *
 * 资源映射关系：
 * packages/images/* -> dist/factverse-bi/assets/images/*
 *
 * 处理流程：
 * 1. 定义资源配置（源目录、输出目录、支持的文件类型）
 * 2. 创建输出目录
 * 3. 复制符合条件的资源文件
 * 4. 输出处理结果
 */
async function buildModulesAssest() {
  try {
    // 输出处理开始信息
    console.log(chalk.cyan("\n=== Processing static assets ===\n"));

    // 定义资源类型和对应的源目录、输出目录、支持的文件扩展名
    const assetConfigs = [
      {
        name: "images",
        sourceDir: path.resolve(projRoot, "packages", "images"), // 源目录
        outputDir: path.resolve(fvbiOutput, "assets", "images"),  // 输出目录
        extensions: [".svg", ".png", ".jpg", ".jpeg", ".gif", ".webp"], // 支持的文件类型
      },
    ];

    // 遍历处理每种资源类型
    for (const config of assetConfigs) {
      try {
        // 确保输出目录存在（不存在则创建）
        await ensureDir(config.outputDir);

        // 复制资源文件
        await copy(config.sourceDir, config.outputDir, {
          // 自定义过滤函数：决定哪些文件需要复制
          filter: (src) => {
            const ext = path.extname(src).toLowerCase(); // 获取文件扩展名
            const basename = path.basename(src);          // 获取文件名

            // 排除 package.json 和 node_modules
            if (basename === "package.json" || basename === "node_modules") {
              return false;
            }

            // 只复制支持的文件类型或目录（没有扩展名的是目录）
            return config.extensions.includes(ext) || !ext;
          },
        });

        // 输出复制成功信息
        console.log(
          chalk.green(`✓ ${config.name} assets copied to ${config.outputDir}`)
        );
      } catch (error) {
        // 单个资源类型处理失败
        console.error(
          chalk.red(`✗ Error copying ${config.name} assets: ${error}`)
        );
        throw error;
      }
    }

    // 所有资源处理完成
    console.log(chalk.green("✓ All static assets processed successfully\n"));
  } catch (error) {
    // 整体错误处理
    console.error(chalk.red(`✗ Error processing assets: ${error}\n`));
    throw error;
  }
}

/**
 * 构建样式模块
 */
async function buildModulesStyles() {
  // 获取所有样式文件
  const input = excludeFiles(
    await glob('**/style/(index|css).{js,ts,vue}', {
      cwd: pkgRoot,
      absolute: true,
      onlyFiles: true,
    })
  )
  const bundle = await rollup({
    input,
    plugins,
    treeshake: false,
  })

  // 输出样式 Bundle
  await writeBundles(
    bundle,
    buildConfigEntries.map(([module, config]): OutputOptions => {
      return {
        format: config.format,
        dir: path.resolve(config.output.path, 'components'),
        exports: module === 'cjs' ? 'named' : undefined,
        preserveModules: true,
        preserveModulesRoot: fvbiRoot,
        sourcemap: true,
        entryFileNames: `[name].${config.ext}`,
      }
    })
  )
}

// ============================================================================
// 导出主任务：按顺序执行所有模块打包子任务
// ============================================================================
/**
 * buildModules 主任务
 *
 * 执行顺序：
 * 1. buildModulesComponents - 打包 Vue 组件和源代码
 * 2. buildModulesStyles - 打包样式文件
 * 3. buildModulesAssest - 复制静态资源
 *
 * 使用 gulp 的 series 函数确保任务按顺序执行
 */
export const buildModules: TaskFunction = series(
  // 任务 1：打包组件和源代码
  withTaskName("buildModulesComponents", buildModulesComponents),
  // withTaskName('buildModulesStyles', buildModulesStyles),

  // 任务 3：复制静态资源
  withTaskName("buildModulesAssest", buildModulesAssest)
);
