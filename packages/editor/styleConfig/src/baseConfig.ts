/*
 * @Date: 2025-11-17 17:48:20
 * @LastEditTime: 2025-11-17 17:48:23
 * @Description:
 */
import { ref } from "vue";
const options = ref({});

const padding = ref({
  name: "内边距",
  id: "padding",
  rule: [
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "paddingTop",
      title: "上边距",
      value: "0",
    },
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "paddingTop",
      title: "下边距",
      value: "0",
    },
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "paddingTop",
      title: "右边距",
      value: "0",
    },
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "paddingTop",
      title: "左边距",
      value: "0",
    },
  ],
});
const border = ref({
  name: "边框",
  id: "border",
  rule: [
    {
      type: "colorPicker",
      field: "borderColor",
      title: "颜色",
      value: "#000000",
      col: {
        span: 10,
      },
      style: {
        witdh: "100%",
      },
      props: {
        showAlpha: true,
        predefine: predefineColors,
      },
    },
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "borderRadio",
      title: "圆角",
      value: "0",
      col: {
        span: 14,
      },
    },
    {
      type: "select",
      props: {
        controlsPosition: "right",
      },
      field: "borderStyle",
      title: "样式",
      options: [
        {
          label: "实线",
          value: "solid",
        },
        {
          label: "虚线",
          value: "2",
        },
        {
          label: "点线",
          value: "3",
        },
      ],
      col: {
        span: 10,
      },
      value: "solid",
    },
    {
      type: "inputNumber",
      field: "borderWidth",
      title: "线宽",
      value: "0",
      props: {
        controlsPosition: "right",
      },
      col: {
        span: 14,
      },
    },
  ],
});
const backgroud = ref({
  name: "背景",
  id: "backgroud",
  rule: [
    {
      type: "radio",
      field: "backgroudType",
      options: [
        {
          label: "颜色",
          value: "color",
        },
        {
          label: "图片",
          value: "image",
        },
        {
          label: "边框",
          value: "border",
        },
      ],
      props: {
        border: true,
      },
      col: {
        span: 24,
      },
      on: {
        change: (value) => {
          formchange("backgroudType", value);
        },
      },
      value: "color",
      control: [
        {
          handle(val) {
            return val == "color";
          },
          rule: [
            {
              type: "colorPicker",
              field: "borderColor",
              value: "#000000",
              col: {
                span: 24,
              },
              style: {
                witdh: "100%",
              },
              props: {
                showAlpha: true,
                predefine: predefineColors,
              },
              on: {
                change: (value) => {
                  formchange("borderColor", value);
                },
              },
            },
          ],
        },
        {
          handle(val) {
            return val == "image";
          },
          rule: [
            {
              type: "upload",
              field: "imgSrc",
              value: "",
              col: {
                span: 24,
              },

              props: {
                action: "/",
                onSuccess:
                  "$FNX:const res = $inject.args[0];\nconst file = $inject.args[1];\n\nfile.url = res.data.url;",
              },
              on: {
                change: (value) => {
                  formchange("imgSrc", value);
                },
              },
            },
          ],
        },
        {
          handle(val) {
            return val == "border";
          },
          rule: [
            {
              type: "select",
              props: {
                controlsPosition: "right",
              },
              field: "borderStyle",
              options: [
                {
                  label: "实线",
                  value: "solid",
                },
                {
                  label: "虚线",
                  value: "2",
                },
                {
                  label: "点线",
                  value: "3",
                },
              ],
              on: {
                change: (value) => {
                  formchange("borderStyle", value);
                },
              },
              col: {
                span: 24,
              },
              value: "solid",
            },
          ],
        },
      ],
    },
  ],
});
