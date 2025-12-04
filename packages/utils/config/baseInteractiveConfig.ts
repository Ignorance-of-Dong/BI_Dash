/*
 * @Author: zhangzheng
 * @Date: 2025-12-03 10:19:14
 * @Description:
 * @LastEditTime: 2025-12-04 11:40:56
 * @LastEditors: zhangzheng
 */
import { useLocale } from "@factverse-bi/hooks";

export const baseInteractiveConfig = (formchange, componentItem) => {
  const { t } = useLocale();
  return [
    {
      type: "input",
      field: "buttonContent",
      title: t("bi.editor.fields.buttonContent"),
      value: "",
      col: {
        span: 24,
      },
      on: {
        change: (value) => {
          formchange("interactive:buttonContent", value);
        },
      },
    },
    {
      type: "select",
      field: "triggerMode",
      title: t("bi.editor.fields.triggerMode"),
      value: "click",
      col: {
        span: 24,
      },
      options: [
        {
          label: t("bi.editor.fields.click"),
          value: "click",
        },
        {
          label: t("bi.editor.fields.doubleClick"),
          value: "doubleClick",
        },
      ],
      on: {
        change: (value) => {
          formchange("interactive:triggerMode", value);
        },
      },
    },
    {
      type: "select",
      field: "actionType",
      title: t("bi.editor.fields.action"),
      value: "jumpSheet",
      col: {
        span: 24,
      },
      options: [
        {
          label: t("bi.editor.fields.jumpSheet"),
          value: "jumpSheet",
        },
        {
          label: t("bi.editor.fields.jumpLink"),
          value: "jumpLink",
        },
        {
          label: t("bi.editor.fields.openFile"),
          value: "openFile",
        },
      ],
      on: {
        change: (value) => {
          formchange("interactive:actionType", value);
        },
      },
      control: [
        {
          handle(val) {
            return val == "jumpSheet";
          },
          rule: [
            // 跳转子沙盘 - 沙盘下拉列表
            {
              type: "select",
              field: "sheetId",
              title: t("bi.editor.fields.sheet"),
              value: "",
              col: {
                span: 24,
              },
              options: [], // 需要动态加载沙盘列表
              on: {
                change: (value) => {
                  formchange("interactive:sheetId", value);
                },
              },
            },
          ],
        },
        {
          handle(val) {
            return val == "jumpLink";
          },
          rule: [
            {
              type: "select",
              field: "linkMode",
              title: t("bi.editor.fields.linkMode"),
              value: "newTab",
              col: {
                span: 24,
              },
              options: [
                {
                  label: t("bi.editor.fields.newTabOpen"),
                  value: "newTab",
                },
                {
                  label: t("bi.editor.fields.currentTabOpen"),
                  value: "currentTab",
                },
              ],
              on: {
                change: (value) => {
                  formchange("interactive:linkMode", value);
                },
              },
            },
            // 跳转超链接 - 地址
            {
              type: "input",
              field: "linkAddress",
              title: t("bi.editor.fields.linkAddress"),
              value: "",
              col: {
                span: 24,
              },
              placeholder: t("bi.editor.fields.pleaseEnterCompleteUrl"),
              on: {
                change: (value) => {
                  formchange("interactive:linkAddress", value);
                },
              },
            },
          ],
        },
        {
          handle(val) {
            return val == "openFile";
          },
          rule: [
            {
              type: "ImageUpload",
              field: "fileUpload",
              title: t("bi.editor.fields.uploadFile"),
              value: "",
              col: {
                span: 24,
              },
              on: {
                change: (value) => {
                  formchange("interactive:fileUpload", value);
                },
              },
            },
          ],
        },
      ],
    },
  ];
};
