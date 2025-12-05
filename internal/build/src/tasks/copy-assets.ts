import path from 'path'
import { copy, ensureDir } from 'fs-extra'
import chalk from 'chalk'
import { fvbiOutput, projRoot } from '@factverse-bi/build-utils'

import type { TaskFunction } from 'gulp'

/**
 * 复制图片资源到静态目录
 * 将 packages/images 中的所有图片文件复制到 dist/factverse-bi/assets/images
 */
export const copyAssets: TaskFunction = async () => {
  try {
    console.log(chalk.cyan('Copying image assets...'))
    
    const imagesSourceDir = path.resolve(projRoot, 'packages', 'images')
    const assetsOutputDir = path.resolve(fvbiOutput, 'assets', 'images')
    
    // 确保输出目录存在
    await ensureDir(assetsOutputDir)
    
    // 复制所有图片文件
    await copy(imagesSourceDir, assetsOutputDir, {
      filter: (src) => {
        // 只复制图片文件，排除 package.json 和 node_modules
        const ext = path.extname(src).toLowerCase()
        const basename = path.basename(src)
        
        if (basename === 'package.json' || basename === 'node_modules') {
          return false
        }
        
        // 支持的图片格式
        const imageExtensions = ['.svg', '.png', '.jpg', '.jpeg', '.gif', '.webp']
        return imageExtensions.includes(ext) || !ext // 包含目录
      }
    })
    
    console.log(chalk.green(`✓ Image assets copied to ${assetsOutputDir}`))
  } catch (error) {
    console.error(chalk.red(`Error copying assets: ${error}`))
    throw error
  }
}

