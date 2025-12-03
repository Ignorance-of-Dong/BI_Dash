/*
 * @Author: zhangzheng
 * @Date: 2025-12-03 10:17:43
 * @Description:
 * @LastEditTime: 2025-12-03 10:18:12
 * @LastEditors: zhangzheng
 */
export const baseDataConfig = (formchange, componentItem) => {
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
