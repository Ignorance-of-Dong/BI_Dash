import path from "path";
import { series } from "gulp";
import { rollup } from "rollup";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import VueMacros from "unplugin-vue-macros/rollup";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import esbuild from "rollup-plugin-esbuild";
import glob from "fast-glob";
import { fvbiRoot, excludeFiles, pkgRoot } from "@factverse-bi/build-utils";
import { generateExternal, withTaskName, writeBundles } from "../utils";
import { FactVerseBIAlias } from "../plugins/factverse-bi-alias";
import { vueCssPlugin } from "../plugins/vue-css-plugin";
import { buildConfigEntries, target } from "../build-info";

import type { TaskFunction } from "gulp";
import type { OutputOptions, Plugin } from "rollup";

// 创建一个简化的插件配置，跳过有问题的 Vue 文件
const createPlugins = (skipVueFiles = false): Plugin[] => {
  const basePlugins: Plugin[] = [
    FactVerseBIAlias(),
    vueCssPlugin(), // 处理 Vue 文件中的 CSS
    json(), // 处理 JSON 文件
    nodeResolve({
      extensions: [".mjs", ".js", ".json", ".ts"],
      preferBuiltins: false,
    }),
    commonjs(),
    esbuild({
      sourceMap: true,
      target,
      loaders: skipVueFiles ? {} : { ".vue": "ts" },
      exclude: [
        /\.css$/,
        /\.scss$/,
        /\.sass$/,
        /\.less$/,
        /\.styl$/,
        /node_modules/,
      ],
    }),
  ];

  if (!skipVueFiles) {
    basePlugins.splice(
      2,
      0,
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
            customElement: false,
          }),
          vueJsx: vueJsx(),
        },
      })
    );
  }

  return basePlugins;
};

const plugins = createPlugins(false);

async function buildModulesComponents() {
  // 构建所有组件文件，包括 Vue 文件
  const input = excludeFiles(
    await glob(["**/*.{js,ts,vue}", "!**/style/(index|css).{js,ts,vue}"], {
      cwd: pkgRoot,
      absolute: true,
      onlyFiles: true,
    })
  );

  console.log(`Building ${input.length} component files...`);

  const externalFn = await generateExternal({ full: false });

  const bundle = await rollup({
    input,
    plugins, // 使用完整的插件配置，包括 Vue 处理
    external: (id) => {
      // 排除 node_modules 中的所有文件
      if (id.includes("node_modules")) return true;
      // 排除二进制文件
      if (id.endsWith(".node")) return true;
      // 使用默认的 external 配置
      return externalFn(id);
    },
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
        preserveModulesRoot: fvbiRoot,
        sourcemap: true,
        entryFileNames: `[name].${config.ext}`,
      };
    })
  );
}

async function buildModulesStyles() {
  const input = excludeFiles(
    await glob("**/style/(index|css).{js,ts,vue}", {
      cwd: pkgRoot,
      absolute: true,
      onlyFiles: true,
    })
  );

  if (input.length === 0) {
    // No style files found, skip this step
    return;
  }

  const bundle = await rollup({
    input,
    plugins,
    treeshake: false,
  });

  await writeBundles(
    bundle,
    buildConfigEntries.map(([module, config]): OutputOptions => {
      return {
        format: config.format,
        dir: path.resolve(config.output.path, "components"),
        exports: module === "cjs" ? "named" : undefined,
        preserveModules: true,
        preserveModulesRoot: fvbiRoot,
        sourcemap: true,
        entryFileNames: `[name].${config.ext}`,
      };
    })
  );
}

export const buildModules: TaskFunction = series(
  withTaskName("buildModulesComponents", buildModulesComponents),
  withTaskName("buildModulesStyles", buildModulesStyles)
);
