/*
 * @Author: zhangzheng
 * @Date: 2025-12-03 10:19:14
 * @Description:
 * @LastEditTime: 2025-12-03 15:34:44
 * @LastEditors: zhangzheng
 */
export const baseInteractiveConfig = (formchange, componentItem) => {
  return [
    {
      type: "input",
      field: "buttonContent",
      title: "按钮内容",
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
      title: "触发方式",
      value: "click",
      col: {
        span: 24,
      },
      options: [
        {
          label: "单击",
          value: "click",
        },
        {
          label: "双击",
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
      title: "行为",
      value: "jumpSheet",
      col: {
        span: 24,
      },
      options: [
        {
          label: "跳转子沙盘",
          value: "jumpSheet",
        },
        {
          label: "跳转超链接",
          value: "jumpLink",
        },
        {
          label: "打开文件",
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
              title: "沙盘",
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
              title: "跳转方式",
              value: "newTab",
              col: {
                span: 24,
              },
              options: [
                {
                  label: "新标签页打开",
                  value: "newTab",
                },
                {
                  label: "当前页打开",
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
              title: "链接地址",
              value: "",
              col: {
                span: 24,
              },
              placeholder: "请输入完整的URL地址",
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
              title: "上传文件",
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
