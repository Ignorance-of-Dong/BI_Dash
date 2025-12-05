/**
 * 图片资源索引
 * 
 * 这些图片文件在打包时不会被打包进 bundle 中，而是作为静态资源
 * 被复制到 dist/factverse-bi/assets/images 目录
 * 
 * 使用方式：
 * import { inspectorArchitecture } from '@factverse-bi/images'
 * // 返回: /assets/images/inspector/architecture.svg
 */

// Inspector 相关图片
export const inspectorArchitecture = '/assets/images/inspector/architecture.svg'
export const inspectorBuilding = '/assets/images/inspector/building.svg'
export const inspectorCardBody = '/assets/images/inspector/card-body.png'
export const inspectorDoubleRight = '/assets/images/inspector/double-right.svg'
export const inspectorLocal = '/assets/images/inspector/local.svg'
export const inspectorPark = '/assets/images/inspector/park.svg'
export const inspectorSend = '/assets/images/inspector/send.svg'
export const inspectorTriangle = '/assets/images/inspector/triangle.svg'

// Inspector Header 相关图片
export const inspectorHeaderAfterSpeed = '/assets/images/inspector/header/after-speed.svg'
export const inspectorHeaderAfter = '/assets/images/inspector/header/after.svg'
export const inspectorHeaderBeforeSpeed = '/assets/images/inspector/header/before-speed.svg'
export const inspectorHeaderBefore = '/assets/images/inspector/header/before.svg'
export const inspectorHeaderHead = '/assets/images/inspector/header/head.svg'
export const inspectorHeaderMiddle = '/assets/images/inspector/header/middle.svg'

/**
 * 图片资源映射表
 * 可用于动态加载图片
 */
export const imageAssets = {
  inspector: {
    architecture: inspectorArchitecture,
    building: inspectorBuilding,
    cardBody: inspectorCardBody,
    doubleRight: inspectorDoubleRight,
    local: inspectorLocal,
    park: inspectorPark,
    send: inspectorSend,
    triangle: inspectorTriangle,
    header: {
      afterSpeed: inspectorHeaderAfterSpeed,
      after: inspectorHeaderAfter,
      beforeSpeed: inspectorHeaderBeforeSpeed,
      before: inspectorHeaderBefore,
      head: inspectorHeaderHead,
      middle: inspectorHeaderMiddle,
    },
  },
}

/**
 * 获取图片资源路径
 * @param key - 图片键名，支持点号分隔的嵌套路径
 * @returns 图片的完整路径
 * 
 * @example
 * getImageAsset('inspector.architecture') // '/assets/images/inspector/architecture.svg'
 * getImageAsset('inspector.header.head') // '/assets/images/inspector/header/head.svg'
 */
export function getImageAsset(key: string): string {
  const keys = key.split('.')
  let current: any = imageAssets
  
  for (const k of keys) {
    if (current && typeof current === 'object' && k in current) {
      current = current[k]
    } else {
      console.warn(`Image asset not found: ${key}`)
      return ''
    }
  }
  
  return typeof current === 'string' ? current : ''
}

export default imageAssets

