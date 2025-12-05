# @factverse-bi/images

图片资源包 - 所有图片文件作为静态资源提供，不被打包到 bundle 中。

## 概述

这个包管理所有的图片资源。在构建过程中：

1. **图片文件不被打包** - 所有 `.svg`, `.png`, `.jpg` 等图片文件不会被包含在 JavaScript bundle 中
2. **作为静态资源复制** - 图片文件被复制到 `dist/factverse-bi/assets/images` 目录
3. **通过索引引用** - 提供 TypeScript 索引文件来管理图片引用路径

## 目录结构

```
packages/images/
├── index.ts                 # 图片资源索引和导出
├── package.json            # 包配置
├── README.md              # 本文件
└── inspector/             # 检查器相关图片
    ├── architecture.svg
    ├── building.svg
    ├── card-body.png
    ├── double-right.svg
    ├── local.svg
    ├── park.svg
    ├── send.svg
    ├── triangle.svg
    └── header/            # 检查器头部图片
        ├── after-speed.svg
        ├── after.svg
        ├── before-speed.svg
        ├── before.svg
        ├── head.svg
        └── middle.svg
```

## 使用方法

### 方式 1：直接导入常量

```typescript
import {
  inspectorArchitecture,
  inspectorBuilding,
  inspectorHeaderHead
} from '@factverse-bi/images'

// 使用
const imgSrc = inspectorArchitecture // '/assets/images/inspector/architecture.svg'
```

### 方式 2：使用映射表

```typescript
import { imageAssets } from '@factverse-bi/images'

// 使用
const imgSrc = imageAssets.inspector.architecture
const headerImg = imageAssets.inspector.header.head
```

### 方式 3：使用辅助函数

```typescript
import { getImageAsset } from '@factverse-bi/images'

// 使用
const imgSrc = getImageAsset('inspector.architecture')
const headerImg = getImageAsset('inspector.header.head')
```

## 构建过程

构建时，图片文件会被：

1. 从 `packages/images` 复制到 `dist/factverse-bi/assets/images`
2. 在 `package.json` 的 `exports` 字段中配置为 `./assets/*`
3. 在 `package.json` 的 `files` 字段中包含 `assets` 目录

## 添加新图片

1. 将图片文件放在 `packages/images` 目录中（可以创建子目录）
2. 在 `index.ts` 中添加对应的导出常量
3. 更新 `imageAssets` 映射表
4. 重新构建项目

例如，添加一个新的 `logo.svg`：

```typescript
// index.ts
export const inspectorLogo = '/assets/images/inspector/logo.svg'

// 更新映射表
export const imageAssets = {
  inspector: {
    // ... 其他图片
    logo: inspectorLogo,
  },
}
```

## 在应用中使用

### Vue 组件中

```vue
<template>
  <img :src="inspectorArchitecture" alt="Architecture" />
</template>

<script setup lang="ts">
import { inspectorArchitecture } from '@factverse-bi/images'
</script>
```

### 在 CSS 中

```css
.icon {
  background-image: url('/assets/images/inspector/architecture.svg');
}
```

## 注意事项

- 图片路径是相对于应用根目录的绝对路径 `/assets/images/...`
- 确保应用的静态文件服务器正确配置了 `assets` 目录
- 在开发环境中，需要配置 Vite 或其他构建工具来正确处理这些路径
- 图片文件不会被打包，所以包的大小会更小

## 性能优势

1. **更小的 Bundle 大小** - 图片不被打包到 JavaScript 中
2. **独立缓存** - 图片可以独立缓存，不受 JavaScript 更新影响
3. **并行加载** - 图片可以与 JavaScript 并行加载
4. **灵活部署** - 图片可以部署到 CDN，与应用分离

## 许可证

ISC

