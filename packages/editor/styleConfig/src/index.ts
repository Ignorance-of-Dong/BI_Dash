/*
 * @Date: 2025-11-17 17:44:01
 * @LastEditTime: 2025-11-17 17:50:11
 * @Description:
 */

import styleConfig from "./config";
export const getComponentStyleConfig = (componentName: string) => {
  const key = componentName + "StyleConfig";
  return styleConfig[key];
};
