/*
 * @Author: zhangzheng
 * @Date: 2025-12-03 10:17:43
 * @Description:
 * @LastEditTime: 2025-12-04 11:41:09
 * @LastEditors: zhangzheng
 */
import { useLocale } from "@factverse-bi/hooks";

export const baseDataConfig = (formchange, componentItem) => {
  const { t } = useLocale();
  return [
    {
      type: "input",
      field: "title",
      title: t("bi.editor.fields.title"),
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
      title: t("bi.editor.fields.dimension"),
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
      title: t("bi.editor.fields.metric"),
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
