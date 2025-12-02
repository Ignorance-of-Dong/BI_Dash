/*
 * @Date: 2025-11-17 17:44:01
 * @LastEditTime: 2025-12-02 17:12:12
 * @Description: 数据配置导出
 */

import styleConfig from "./config";

export const getComponentDataConfig = (componentName: string) => {
  const key = componentName + "DataConfig";
  return styleConfig[key];
};

// 导出拖拽面板组件
export { default as DraggablePanel } from "./draggablePanel.vue";
