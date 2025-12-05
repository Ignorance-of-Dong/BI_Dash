import type { Plugin } from "rollup";
import fs from "fs";
import path from "path";

/**
 * 简单的 JSON 插件，用于处理 JSON 文件导入
 */
export function jsonPlugin(): Plugin {
  return {
    name: "json-plugin",
    resolveId(id) {
      if (id.endsWith(".json")) {
        // 使用虚拟 ID 来避免与实际文件冲突
        return {
          id: `\0json:${id}`,
          external: false,
        };
      }
      return null;
    },
    load(id) {
      if (id.startsWith("\0json:") && id.endsWith(".json")) {
        const realId = id.slice(6); // 移除 \0json: 前缀
        try {
          // 尝试读取文件
          const resolvedPath = path.resolve(realId);
          if (!fs.existsSync(resolvedPath)) {
            // 如果文件不存在，返回空对象
            console.warn(
              `JSON file not found: ${realId}, returning empty object`
            );
            return `export default {};`;
          }
          const json = fs.readFileSync(resolvedPath, "utf-8");
          const parsed = JSON.parse(json);
          return `export default ${JSON.stringify(parsed)};`;
        } catch (error) {
          console.warn(
            `Error loading JSON file ${realId}: ${error}, returning empty object`
          );
          return `export default {};`;
        }
      }
      return null;
    },
  };
}
