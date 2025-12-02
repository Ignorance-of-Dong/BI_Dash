/*
 * @Date: 2025-11-17 17:44:01
 * @LastEditTime: 2025-12-02 15:38:32
 * @Description:
 */

import styleConfig from "./config";
export const getComponentStyleConfig = (componentName: string) => {
  const key = componentName + "StyleConfig";
  return styleConfig[key];
};
