import path from "path";
import { rollup } from "rollup";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import VueMacros from "unplugin-vue-macros/rollup";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import esbuild, { minify as minifyPlugin } from "rollup-plugin-esbuild";
import replace from "@rollup/plugin-replace";
import { parallel } from "gulp";
import { camelCase, upperFirst } from "lodash";
import { PKG_BRAND_NAME, PKG_NAME } from "@factverse-bi/build-constants";
import {
  fvbiOutput,
  fvbiRoot,
  formatBundleFilename,
  generateExternal,
  withTaskName,
  writeBundles,
} from "../utils";
import { FactVerseBIAlias } from "../plugins/factverse-bi-alias";
import { vueCssPlugin } from "../plugins/vue-css-plugin";
import { target } from "../build-info";

import type { TaskFunction } from "gulp";
import type { Plugin } from "rollup";

const banner = `/*! ${PKG_BRAND_NAME} v${
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require(path.resolve(fvbiRoot, "package.json")).version
} */\n`;

async function buildFullEntry(minify: boolean) {
  const plugins: Plugin[] = [
    FactVerseBIAlias(),
    vueCssPlugin(), // 处理 Vue 文件中的 CSS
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
      exclude: [],
      sourceMap: minify,
      target,
      loaders: {
        ".vue": "ts",
      },
      define: {
        "process.env.NODE_ENV": JSON.stringify("production"),
      },
      treeShaking: true,
      legalComments: "eof",
    }),
    replace({
      "process.env.NODE_ENV": JSON.stringify("production"),
      preventAssignment: true,
    }),
  ];

  if (minify) {
    plugins.push(
      minifyPlugin({
        target,
        sourceMap: true,
      })
    );
  }

  const bundle = await rollup({
    input: path.resolve(fvbiRoot, "index.ts"),
    plugins,
    external: await generateExternal({ full: true }),
    treeshake: true,
  });

  await writeBundles(bundle, [
    {
      format: "umd",
      file: path.resolve(
        fvbiOutput,
        "dist",
        formatBundleFilename("index.full", minify, "js")
      ),
      exports: "named",
      name: upperFirst(camelCase(PKG_NAME)),
      globals: {
        vue: "Vue",
      },
      sourcemap: minify,
      banner,
    },
    {
      format: "esm",
      file: path.resolve(
        fvbiOutput,
        "dist",
        formatBundleFilename("index.full", minify, "mjs")
      ),
      sourcemap: minify,
      banner,
    },
  ]);
}

export const buildFull = (minify: boolean) => async () =>
  Promise.all([buildFullEntry(minify)]);

export const buildFullBundle: TaskFunction = parallel(
  withTaskName("buildFullMinified", buildFull(true)),
  withTaskName("buildFull", buildFull(false))
);
