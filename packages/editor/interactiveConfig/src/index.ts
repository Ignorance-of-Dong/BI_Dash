/*
 * @Date: 2025-11-17 17:44:01
 * @LastEditTime: 2025-12-03 10:31:48
 * @Description: 数据配置导出
 */

import interactiveConfigData from "./config";

export const getComponentInteractiveConfig = (componentName: string) => {
  const key = componentName + "InteractiveConfig";
  return interactiveConfigData[key];
};
