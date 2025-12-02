/*
 * @Author: zhangzheng
 * @Date: 2025-12-02 17:05:32
 * @Description:
 * @LastEditTime: 2025-12-02 17:07:30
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
