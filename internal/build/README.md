# @factverse-bi/build

FactVerse BI 的构建工具链。

## 功能

- 📦 **多格式输出**: ESM、CommonJS、UMD
- 🎯 **模块构建**: 保留目录结构的模块化构建
- 📝 **类型定义**: 自动生成 TypeScript 类型定义
- 🎨 **样式处理**: 支持 Vue 单文件组件中的样式
- 🚀 **优化**: Tree Shaking、代码压缩、Source Map

## 快速开始

### 安装

```bash
cd internal/build
pnpm install
```

### 构建

```bash
# 从项目根目录
pnpm run build

# 或从 internal/build 目录
pnpm run start
```

## 脚本命令

| 命令 | 描述 |
|------|------|
| `pnpm run start` | 执行完整构建 |
| `pnpm run start:buildModules` | 只构建模块 |
| `pnpm run start:buildFullBundle` | 只构建完整包 |
| `pnpm run start:generateTypesDefinitions` | 只生成类型定义 |
| `pnpm run dev` | 开发模式（stub） |

## 项目结构

```
src/
├── tasks/              # 构建任务
│   ├── modules.ts      # 模块构建任务
│   ├── full-bundle.ts  # 完整包构建任务
│   └── types-definitions.ts # 类型定义生成
├── plugins/            # Rollup 插件
│   ├── factverse-bi-alias.ts
│   └── vue-css-plugin.ts
├── utils/              # 工具函数
│   ├── rollup.ts
│   ├── gulp.ts
│   ├── process.ts
│   ├── pkg.ts
│   └── error-handler.ts
├── build-info.ts       # 构建配置
└── index.ts            # 入口文件
```

## 配置

### build-info.ts

定义输出格式和路径：

```typescript
export const buildConfig = {
  esm: { format: 'esm', ext: 'mjs', ... },
  cjs: { format: 'cjs', ext: 'js', ... }
}
```

### 修改输出路径

编辑 `build-info.ts` 中的 `buildConfig` 对象。

## 依赖

- **gulp**: 任务运行器
- **rollup**: 模块打包器
- **@vitejs/plugin-vue**: Vue 3 支持
- **ts-morph**: TypeScript AST 操作
- **esbuild**: 代码转译和压缩

## 常见问题

### 构建失败

1. 清理缓存: `rm -rf dist node_modules`
2. 重新安装: `pnpm install`
3. 检查日志: 查看错误信息

### 类型定义缺失

确保所有源文件都被正确扫描：
- 检查 `types-definitions.ts` 中的 glob 模式
- 验证文件路径是否正确

### 性能优化

- 使用 `pnpm run start:buildModules` 只构建必要部分
- 增加 Node.js 内存: `NODE_OPTIONS=--max-old-space-size=4096 pnpm run build`

## 调试

启用详细日志：

```bash
DEBUG=* pnpm run start
```

## 许可证

ISC

