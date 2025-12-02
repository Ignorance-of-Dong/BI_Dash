import path from "path";
import { mkdir, readFile, writeFile } from "fs/promises";
import * as vueCompiler from "vue/compiler-sfc";
import { Project } from "ts-morph";
import glob from "fast-glob";
import chalk from "chalk";
import {
  buildOutput,
  fvbiRoot,
  pkgRoot,
  projRoot,
} from "@factverse-bi/build-utils";
import { pathRewriter } from "../utils";
import type { SourceFile } from "ts-morph";

const TSCONFIG_PATH = path.resolve(projRoot, "tsconfig.web.json");
const outDir = path.resolve(buildOutput, "types");

/**
 * fork = require( https://github.com/egoist/vue-dts-gen/blob/main/src/index.ts
 */
export const generateTypesDefinitions = async () => {
  const project = new Project({
    compilerOptions: {
      emitDeclarationOnly: true,
      outDir,
      baseUrl: projRoot,
      preserveSymlinks: true,
      skipLibCheck: true,
      noImplicitAny: false,
    },
    tsConfigFilePath: TSCONFIG_PATH,
    skipAddingFilesFromTsConfig: true,
  });

  const sourceFiles = await addSourceFiles(project);
  console.log(chalk.bold("Type declaration generation started"));

  const diagnostics = project.getPreEmitDiagnostics();
  console.log(project.formatDiagnosticsWithColorAndContext(diagnostics));

  await project.emit({
    emitOnlyDtsFiles: true,
  });

  const tasks = sourceFiles.map(async (sourceFile) => {
    const relativePath = path.relative(pkgRoot, sourceFile.getFilePath());
    console.log(chalk.bold(`Generating definition for file: ${relativePath}`));

    const emitOutput = sourceFile.getEmitOutput();
    const emitFiles = emitOutput.getOutputFiles();
    if (emitFiles.length === 0) {
      throw new Error(`Emit no file: ${relativePath}`);
    }

    const tasks = emitFiles.map(async (outputFile) => {
      const filepath = outputFile.getFilePath();
      await mkdir(path.dirname(filepath), {
        recursive: true,
      });

      await writeFile(
        filepath,
        pathRewriter("esm")(outputFile.getText()),
        "utf8"
      );

      console.log(chalk.bold(`Definition for file: ${relativePath} generated`));
    });

    await Promise.all(tasks);
  });

  await Promise.all(tasks);
};

async function addSourceFiles(project: Project) {
  project.addSourceFileAtPath(path.resolve(projRoot, "typings/env.d.ts"));

  const globSourceFile = "**/*.{js?(x),ts?(x),vue}";
  const filePaths = excludeFiles(
    await glob([globSourceFile, "!factverse-bi/**/*"], {
      cwd: pkgRoot,
      absolute: true,
      onlyFiles: true,
    })
  );
  const fvbiPaths = excludeFiles(
    await glob(globSourceFile, {
      cwd: fvbiRoot,
      onlyFiles: true,
    })
  );

  const sourceFiles: SourceFile[] = [];
  await Promise.all([
    ...filePaths.map(async (file) => {
      if (file.endsWith(".vue")) {
        const content = await readFile(file, "utf-8");
        const hasTsNoCheck = content.includes("@ts-nocheck");

        const sfc = vueCompiler.parse(content);
        const { script, scriptSetup } = sfc.descriptor;
        if (script || scriptSetup) {
          let content =
            (hasTsNoCheck ? "// @ts-nocheck\n" : "") + (script?.content ?? "");

          if (scriptSetup) {
            const compiled = vueCompiler.compileScript(sfc.descriptor, {
              id: "xxx",
            });
            content += compiled.content;
          }

          const lang = scriptSetup?.lang || script?.lang || "js";
          const sourceFile = project.createSourceFile(
            `${path.relative(process.cwd(), file)}.${lang}`,
            content
          );
          sourceFiles.push(sourceFile);
        }
      } else {
        const sourceFile = project.addSourceFileAtPath(file);
        sourceFiles.push(sourceFile);
      }
    }),
    ...fvbiPaths.map(async (file) => {
      const content = await readFile(path.resolve(fvbiRoot, file), "utf-8");
      sourceFiles.push(
        project.createSourceFile(path.resolve(pkgRoot, file), content)
      );
    }),
  ]);

  return sourceFiles;
}

function excludeFiles(files: string[]) {
  const excludes = ["node_modules", "test", "mock", "gulpfile", "dist"];
  return files.filter(
    (path) => !excludes.some((exclude) => path.includes(exclude))
  );
}
