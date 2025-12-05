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
import chalk from "chalk";
import {
  PKG_BRAND_NAME,
  PKG_CAMELCASE_NAME,
  PKG_CAMELCASE_LOCAL_NAME,
} from "@factverse-bi/build-constants";
import {
  formatBundleFilename,
  generateExternal,
  withTaskName,
  writeBundles,
} from "../utils";
import { ProgressBar } from "../utils/progress";
import { FactVerseBIAlias } from "../plugins/factverse-bi-alias";
import { vueCssPlugin } from "../plugins/vue-css-plugin";
import { ImagesAssetPlugin } from "../plugins/images-asset-plugin";
import { target } from "../build-info";
import glob from "fast-glob";

import type { TaskFunction } from "gulp";
import type { Plugin } from "rollup";
import {
  localeRoot,
  fvbiOutput,
  fvbiRoot,
} from "../../../build-utils/src/paths";
import { jsonPlugin } from "../plugins/json-plugin";

const banner = `/*! ${PKG_BRAND_NAME} v${
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require(path.resolve(fvbiRoot, "package.json")).version
} */\n`;

async function buildFullEntry(minify: boolean) {
  const mode = minify ? "minified" : "full";
  const progress = new ProgressBar({
    total: 100,
    label: `Building ${mode} bundle`,
  });
  progress.update(10);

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
      exclude: [],
      sourceMap: minify,
      target,
      loaders: {
        ".vue": "ts",
        ".json": "json",
      },
      define: {
        "process.env.NODE_ENV": '"production"',
      },
      treeShaking: true,
      legalComments: "eof",
    }),
    replace({
      "process.env.NODE_ENV": '"production"',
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

  progress.update(40);

  const bundle = await rollup({
    input: path.resolve(fvbiRoot, "index.ts"),
    plugins,
    external: await generateExternal({ full: true }),
    treeshake: true,
  });

  progress.update(70);

  await writeBundles(bundle, [
    {
      format: "umd",
      file: path.resolve(
        fvbiOutput,
        "dist",
        formatBundleFilename("index.full", minify, "js")
      ),
      exports: "named",
      name: PKG_CAMELCASE_NAME,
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

  progress.finish();
  console.log(chalk.green(`✓ ${mode} bundle built successfully\n`));
}

async function buildFullLocale(minify: boolean) {
  const files = await glob(`**/*.ts`, {
    cwd: path.resolve(localeRoot, "lang"),
    absolute: true,
  });
  return Promise.all(
    files.map(async (file) => {
      const filename = path.basename(file, ".ts");
      const name = upperFirst(camelCase(filename));

      const bundle = await rollup({
        input: file,
        plugins: [
          esbuild({
            minify,
            sourceMap: minify,
            target,
          }),
        ],
      });
      await writeBundles(bundle, [
        {
          format: "umd",
          file: path.resolve(
            fvbiOutput,
            "dist/locale",
            formatBundleFilename(filename, minify, "js")
          ),
          exports: "default",
          name: `${PKG_CAMELCASE_LOCAL_NAME}${name}`,
          sourcemap: minify,
          banner,
        },
        {
          format: "esm",
          file: path.resolve(
            fvbiOutput,
            "dist/locale",
            formatBundleFilename(filename, minify, "mjs")
          ),
          sourcemap: minify,
          banner,
        },
      ]);
    })
  );
}

export const buildFull = (minify: boolean) => async () =>
  Promise.all([buildFullEntry(minify), buildFullLocale(minify)]);

export const buildFullBundle: TaskFunction = parallel(
  withTaskName("buildFullMinified", buildFull(true)),
  withTaskName("buildFull", buildFull(false))
);
