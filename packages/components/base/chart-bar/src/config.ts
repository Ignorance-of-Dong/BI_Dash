import { baseInteractiveConfig } from "@factverse-bi/utils/config";

/*
 * @Author: zhangzheng
 * @Date: 2025-12-02 17:05:32
 * @Description:
 * @LastEditTime: 2025-12-03 10:22:55
 * @LastEditors: zhangzheng
 */
export const useChartBarDataConfig = (formchange, componentItem) => {
  return [
    {
      type: "input",
      field: "title",
      title: "标题",
      value: "",
      col: {
        span: 24,
      },
      on: {
        change: (value) => {
          formchange("config:title", value);
        },
      },
    },
    {
      type: "draggablePanel",
      field: "title",
      title: "维度",
      value: "",
      col: {
        span: 24,
      },
      on: {
        change: (value) => {
          formchange("config:title", value);
        },
      },
    },
    {
      type: "draggablePanel",
      field: "title",
      title: "指标",
      value: "",
      col: {
        span: 24,
      },
      on: {
        change: (value) => {
          formchange("config:title", value);
        },
      },
    },
  ];
};

export const useChartBarInteractiveConfig = (formchange, componentItem) => {
  return baseInteractiveConfig(formchange, componentItem);
};
