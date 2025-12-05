/*
 * @Author: Cascade
 * @Date: 2025-12-04
 * @Description: 处理图片资源的 Rollup 插件
 * 将 @factverse-bi/images 导入转换为静态资源路径
 */
import type { Plugin } from 'rollup'

/**
 * 图片资源插件
 * 
 * 功能：
 * 1. 拦截 @factverse-bi/images 的导入
 * 2. 将其转换为 /assets/images 的路径引用
 * 3. 不打包图片文件到 bundle 中
 * 
 * 示例：
 * import send from '@factverse-bi/images/inspector/send.svg'
 * 转换为：
 * export default '/assets/images/inspector/send.svg'
 */
export function ImagesAssetPlugin(): Plugin {
  const IMAGES_PREFIX = '@factverse-bi/images'
  
  return {
    name: 'images-asset-plugin',
    
    resolveId(id) {
      // 拦截 @factverse-bi/images 的导入
      if (id.startsWith(IMAGES_PREFIX)) {
        // 返回一个虚拟 ID，让 load 钩子处理
        return {
          id: `\0${id}`,
          external: false
        }
      }
      return null
    },
    
    load(id) {
      // 处理虚拟 ID
      if (id.startsWith('\0' + IMAGES_PREFIX)) {
        // 移除虚拟 ID 前缀
        const realId = id.slice(1)
        
        // 提取相对路径
        const relativePath = realId.replace(IMAGES_PREFIX + '/', '')
        
        // 返回路径字符串
        return `export default '/assets/images/${relativePath}'`
      }
      
      return null
    }
  }
}

export default ImagesAssetPlugin

