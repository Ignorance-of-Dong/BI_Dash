/**
 * 类型定义生成模块
 *
 * 该模块负责生成和处理 TypeScript 类型定义文件 (.d.ts)
 * 主要功能包括：
 * 1. 使用 vue-tsc 编译器生成类型定义文件
 * 2. 重写类型定义文件中的路径引用（转换为 ESM 格式）
 * 3. 复制和整理生成的类型文件到目标目录
 */

// 导入 Node.js 内置的路径处理模块
import path from 'path'

// 导入 Node.js 文件系统异步操作模块（用于读写文件）
import { readFile, writeFile } from 'fs/promises'

// 导入快速全局匹配库（用于查找符合条件的文件）
import glob from 'fast-glob'

// 导入文件系统扩展库（提供复制和删除目录等高级操作）
import { copy, remove } from 'fs-extra'

// 导入项目工具函数：pathRewriter（路径重写器）和 run（命令执行器）
import { pathRewriter, run } from '../utils'

// 导入构建输出目录路径常量
import { buildOutput } from '../../../build-utils/src/paths'

/**
 * 生成 TypeScript 类型定义文件的主函数
 *
 * 执行流程：
 * 1. 调用 vue-tsc 编译器生成 .d.ts 类型定义文件
 * 2. 遍历所有生成的 .d.ts 文件，重写其中的路径引用为 ESM 格式
 * 3. 将 factverse-bi 子目录中的类型文件复制到上级目录
 * 4. 删除 factverse-bi 子目录（因为文件已复制）
 *
 * @async
 * @returns {Promise<void>} 无返回值，但会在文件系统中生成和修改类型定义文件
 */
export const generateTypesDefinitions = async () => {
  // 第一步：使用 vue-tsc 生成类型定义文件
  try {
    // 执行 vue-tsc 命令
    // 参数说明：
    // -p tsconfig.web.json: 指定使用的 TypeScript 配置文件
    // --declaration: 生成 .d.ts 类型定义文件
    // --emitDeclarationOnly: 仅生成类型定义文件，不生成 JavaScript 代码
    // --declarationDir dist/types: 指定类型定义文件的输出目录
    await run(
      'npx vue-tsc -p tsconfig.web.json --declaration --emitDeclarationOnly --declarationDir dist/types'
    )
  } catch (error) {
    // 如果 vue-tsc 执行失败，仅输出警告但不中断流程
    // 原因：vue-tsc 可能已经部分生成了 .d.ts 文件，继续处理这些文件仍然有价值
    console.warn('警告：vue-tsc 遇到了一些类型错误，但继续进行类型生成...')
    // 继续执行后续步骤，即使 vue-tsc 失败，因为可能已经生成了部分 .d.ts 文件
  }

  // 第二步：处理生成的类型定义文件
  // 构建类型定义文件所在的目录路径
  // 注：vue-tsc 生成的类型文件直接在 dist/types 目录下
  const typesDir = path.join(buildOutput, 'types')

  try {
    // 使用 glob 模式查找所有 .d.ts 类型定义文件
    // `**/*.d.ts` 表示递归查找所有子目录中的 .d.ts 文件
    const filePaths = await glob(`**/*.d.ts`, {
      cwd: typesDir,        // 指定搜索的当前工作目录
      absolute: true,       // 返回绝对路径而不是相对路径
    })

    // 为每个找到的 .d.ts 文件创建一个异步任务
    const rewriteTasks = filePaths.map(async (filePath) => {
      // 读取文件内容（使用 UTF-8 编码）
      const content = await readFile(filePath, 'utf8')

      // 使用 pathRewriter 函数重写文件中的路径引用
      // pathRewriter('esm') 返回一个函数，用于将路径转换为 ESM 格式
      // 这样可以确保类型定义文件中的导入路径与 ESM 模块系统兼容
      await writeFile(filePath, pathRewriter('esm')(content), 'utf8')
    })

    // 等待所有文件重写任务完成
    // Promise.all 会并发执行所有任务，提高处理效率
    await Promise.all(rewriteTasks)

    // 第三步：复制 factverse-bi 子目录中的类型文件到上级目录
    // 构建 factverse-bi 子目录的路径
    const sourceDir = path.join(typesDir, 'factverse-bi')

    // 检查源目录是否存在
    try {
      // 将 factverse-bi 目录中的所有文件复制到 typesDir（上级目录）
      // 这样做是为了扁平化目录结构，方便使用者访问类型定义文件
      await copy(sourceDir, typesDir, {
        // 不覆盖已存在的文件，避免冲突
        overwrite: false,
        // 过滤掉 factverse-bi 目录本身，防止递归复制
        filter: (src) => !src.endsWith('factverse-bi')
      })

      // 第四步：删除原始的 factverse-bi 子目录
      // 因为文件已经复制到上级目录，原目录已无用处
      await remove(sourceDir).catch(() => {
        // 如果删除失败，仅输出警告，不中断流程
        console.warn('警告：无法删除 factverse-bi 类型定义目录')
      })
    } catch (error) {
      // 如果源目录不存在或复制失败，仅输出警告，不中断流程
      // 这是正常的，因为 factverse-bi 目录可能不存在
      console.warn('警告：无法复制 factverse-bi 类型定义目录（目录可能不存在）')
    }
  } catch (error) {
    // 捕获整个处理流程中的任何错误
    // 输出警告信息，但不抛出异常，允许构建流程继续进行
    console.warn('警告：无法处理类型定义文件', error)
  }
}
