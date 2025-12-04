/*
 * @Author: zhangzheng
 * @Date: 2025-12-02 17:05:32
 * @Description:
 * @LastEditTime: 2025-12-04 14:04:07
 * @LastEditors: zhangzheng
 */
import {
  baseDataConfig,
  baseInteractiveConfig,
} from "@factverse-bi/utils/config";
export const useChartBarDataConfig = (formchange, componentItem) => {
  return baseDataConfig(formchange, componentItem);
};

export const useChartBarInteractiveConfig = (formchange, componentItem) => {
  return baseInteractiveConfig(formchange, componentItem);
};
