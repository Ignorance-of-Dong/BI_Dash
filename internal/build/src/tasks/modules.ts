import path from "path";
import { series } from "gulp";
import { rollup } from "rollup";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import VueMacros from "unplugin-vue-macros/rollup";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import esbuild from "rollup-plugin-esbuild";
import glob from "fast-glob";
import { copy, ensureDir } from "fs-extra";
import chalk from "chalk";
import { generateExternal, withTaskName, writeBundles } from "../utils";
import { FactVerseBIAlias } from "../plugins/factverse-bi-alias";
import { jsonPlugin } from "../plugins/json-plugin";
import { vueCssPlugin } from "../plugins/vue-css-plugin";
import { styleExtractorPlugin } from "../plugins/style-extractor-plugin";
import { ImagesAssetPlugin } from "../plugins/images-asset-plugin";
import { buildConfigEntries, target } from "../build-info";

import type { TaskFunction } from "gulp";
import type { OutputOptions, Plugin } from "rollup";
import { fvbiRoot, pkgRoot, projRoot } from "../../../build-utils/src/paths";
import { excludeFiles } from "@factverse-bi/build-utils";
import { fvbiOutput } from "@factverse-bi/build-utils";

const plugins: Plugin[] = [
  jsonPlugin(),
  vueCssPlugin(),
  ImagesAssetPlugin(),
  FactVerseBIAlias(),
  VueMacros({
    setupComponent: false,
    setupSFC: false,
    plugins: {
      vue: vue({
        isProduction: true,
        template: {
          compilerOptions: {
            hoistStatic: false,
            cacheHandlers: false,
          },
        },
      }),
      vueJsx: vueJsx(),
    },
  }),
  nodeResolve({
    extensions: [".mjs", ".js", ".json", ".ts"],
  }),
  commonjs(),
  esbuild({
    sourceMap: true,
    target,
    loaders: {
      ".vue": "ts",
      ".css": "text",
      ".scss": "text",
      ".sass": "text",
      ".less": "text",
      ".styl": "text",
    },
  }),
];

async function buildModulesComponents() {
  const input = excludeFiles(
    await glob(
      [
        "**/*.{js,ts,vue}",
        "**/*.{css,scss,sass,less,styl}",
        "**/style/(index|css).{js,ts,vue}",
        "!**/node_modules/**",
      ],
      {
        cwd: pkgRoot,
        absolute: true,
        onlyFiles: true,
      }
    )
  );
  const bundle = await rollup({
    input,
    plugins,
    external: await generateExternal({ full: false }),
    treeshake: { moduleSideEffects: false },
  });

  await writeBundles(
    bundle,
    buildConfigEntries.map(([module, config]): OutputOptions => {
      return {
        format: config.format,
        dir: config.output.path,
        exports: module === "cjs" ? "named" : undefined,
        preserveModules: true,
        preserveModulesRoot: pkgRoot,
        sourcemap: true,
        entryFileNames: `[name].${config.ext}`,
      };
    })
  );
}

/**
 * 打包 Vue 组件中的样式文件
 * 支持多种样式格式：scss, sass, less, css, styl
 * 输出到各模块的 styles 目录
 */
async function buildModulesStyles() {
  try {
    console.log(chalk.cyan("\n=== Building component styles ===\n"));

    // 获取所有样式入口文件
    const styleInputs = excludeFiles(
      await glob(["**/style/(index|css).{js,ts}", "!**/node_modules/**"], {
        cwd: pkgRoot,
        absolute: true,
        onlyFiles: true,
      })
    );

    if (styleInputs.length === 0) {
      console.log(chalk.yellow("⚠ No style files found to build\n"));
      return;
    }

    console.log(chalk.blue(`Found ${styleInputs.length} style entry files`));

    // 为每个模块格式构建样式
    const bundle = await rollup({
      input: styleInputs,
      plugins: [
        vueCssPlugin(),
        styleExtractorPlugin(),
        jsonPlugin(),
        FactVerseBIAlias(),
        nodeResolve({
          extensions: [".mjs", ".js", ".json", ".ts"],
        }),
        commonjs(),
        esbuild({
          sourceMap: true,
          target,
          loaders: {
            ".vue": "ts",
          },
        }),
      ],
      external: await generateExternal({ full: false }),
      treeshake: { moduleSideEffects: true }, // 保留样式的副作用
    });

    await writeBundles(
      bundle,
      buildConfigEntries.map(([module, config]): OutputOptions => {
        return {
          format: config.format,
          dir: path.resolve(config.output.path, "styles"),
          exports: module === "cjs" ? "named" : undefined,
          preserveModules: true,
          preserveModulesRoot: pkgRoot,
          sourcemap: true,
          entryFileNames: `[name].${config.ext}`,
        };
      })
    );

    console.log(chalk.green("✓ Component styles built successfully\n"));
  } catch (error) {
    console.error(chalk.red(`✗ Error building styles: ${error}\n`));
    throw error;
  }
}

/**
 * 复制静态资源文件到输出目录
 * 支持的资源类型：
 * - 图片文件 (svg, png, jpg, jpeg, gif, webp)
 * - 其他静态资源
 *
 * 资源映射关系：
 * packages/images/* -> dist/factverse-bi/assets/images/*
 */
async function buildModulesAssest() {
  try {
    console.log(chalk.cyan("\n=== Processing static assets ===\n"));

    // 定义资源类型和对应的源目录、输出目录
    const assetConfigs = [
      {
        name: "images",
        sourceDir: path.resolve(projRoot, "packages", "images"),
        outputDir: path.resolve(fvbiOutput, "assets", "images"),
        extensions: [".svg", ".png", ".jpg", ".jpeg", ".gif", ".webp"],
      },
    ];

    // 处理每种资源类型
    for (const config of assetConfigs) {
      try {
        // 确保输出目录存在
        await ensureDir(config.outputDir);

        // 复制资源文件
        await copy(config.sourceDir, config.outputDir, {
          filter: (src) => {
            const ext = path.extname(src).toLowerCase();
            const basename = path.basename(src);

            // 排除 package.json 和 node_modules
            if (basename === "package.json" || basename === "node_modules") {
              return false;
            }

            // 只复制支持的文件类型或目录
            return config.extensions.includes(ext) || !ext;
          },
        });

        console.log(
          chalk.green(`✓ ${config.name} assets copied to ${config.outputDir}`)
        );
      } catch (error) {
        console.error(
          chalk.red(`✗ Error copying ${config.name} assets: ${error}`)
        );
        throw error;
      }
    }

    console.log(chalk.green("✓ All static assets processed successfully\n"));
  } catch (error) {
    console.error(chalk.red(`✗ Error processing assets: ${error}\n`));
    throw error;
  }
}

// async function buildModulesStyles() {
//   const input = excludeFiles(
//     await glob(["**/style/(index|css).{js,ts,vue}", "!**/node_modules/**"], {
//       cwd: pkgRoot,
//       absolute: true,
//       onlyFiles: true,
//     })
//   );
//   const bundle = await rollup({
//     input,
//     plugins,
//     treeshake: false,
//   });

//   await writeBundles(
//     bundle,
//     buildConfigEntries.map(([module, config]): OutputOptions => {
//       return {
//         format: config.format,
//         dir: path.resolve(config.output.path, "components"),
//         exports: module === "cjs" ? "named" : undefined,
//         preserveModules: true,
//         preserveModulesRoot: pkgRoot,
//         sourcemap: true,
//         entryFileNames: `[name].${config.ext}`,
//       };
//     })
//   );
// }

export const buildModules: TaskFunction = series(
  withTaskName("buildModulesComponents", buildModulesComponents),
  withTaskName("buildModulesStyles", buildModulesStyles),
  withTaskName("buildModulesAssest", buildModulesAssest)
);
