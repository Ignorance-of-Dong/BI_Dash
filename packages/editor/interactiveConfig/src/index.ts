/*
 * @Date: 2025-11-17 17:44:01
 * @LastEditTime: 2025-12-02 16:34:00
 * @Description: 数据配置导出
 */

import interactiveConfig from "./config";

export const getComponentInteractiveConfig = (componentName: string) => {
  const key = componentName + "InteractiveConfig";
  return interactiveConfig[key];
};
