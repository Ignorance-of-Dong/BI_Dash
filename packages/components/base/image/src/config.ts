/*
 * @Date: 2025-11-17 16:28:54
 * @LastEditTime: 2025-11-19 14:49:40
 * @Description:
 */

import { PRE_DEFINE_COLORS } from "@factverse-bi/constants/editor";
import { ref } from "vue";
export const useImageStyleConfig = (formchange, componentItem) => {
  const title = ref({
    name: "标题",
    id: "title",
    rule: [
      {
        type: "input",
        field: "title",
        title: "标题",
        value: componentItem.config.title,
        col: {
          span: 24,
        },
        on: {
          change: (value) => {
            formchange("config:title", value);
          },
        },
      },
    ],
  });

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
        value: componentItem.style.paddingTop,
        on: {
          change: (value) => {
            formchange("style:paddingTop", value);
          },
        },
      },
      {
        type: "inputNumber",
        props: {
          controlsPosition: "right",
        },
        field: "paddingBottom",
        title: "下边距",
        value: componentItem.style.paddingBottom,
        on: {
          change: (value) => {
            formchange("style:paddingBottom", value);
          },
        },
      },
      {
        type: "inputNumber",
        props: {
          controlsPosition: "right",
        },
        field: "paddingRight",
        title: "右边距",
        value: componentItem.style.paddingRight,
        on: {
          change: (value) => {
            formchange("style:paddingRight", value);
          },
        },
      },
      {
        type: "inputNumber",
        props: {
          controlsPosition: "right",
        },
        field: "paddingLeft",
        title: "左边距",
        value: componentItem.style.paddingLeft,
        on: {
          change: (value) => {
            formchange("style:paddingLeft", value);
          },
        },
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
        value: componentItem.style.borderColor,
        col: {
          span: 10,
        },
        style: {
          witdh: "100%",
        },
        props: {
          showAlpha: true,
          predefine: PRE_DEFINE_COLORS,
        },
        on: {
          change: (value) => {
            formchange("style:borderColor", value);
          },
        },
      },
      {
        type: "inputNumber",
        props: {
          controlsPosition: "right",
        },
        field: "borderRadius",
        title: "圆角",
        value: componentItem.style.borderRadius,
        col: {
          span: 14,
        },
        on: {
          change: (value) => {
            formchange("style:borderRadius", value);
          },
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
            value: "dashed",
          },
          {
            label: "点线",
            value: "dotted",
          },
        ],
        on: {
          change: (value) => {
            formchange("style:borderStyle", value);
          },
        },
        col: {
          span: 10,
        },
        value: componentItem.style.borderStyle,
      },
      {
        type: "inputNumber",
        field: "borderWidth",
        title: "线宽",
        value: componentItem.style.borderWidth,
        props: {
          controlsPosition: "right",
        },
        col: {
          span: 14,
        },
        on: {
          change: (value) => {
            formchange("style:borderWidth", value);
          },
        },
      },
    ],
  });
  const picture = ref({
    name: "图片",
    id: "picture",
    rule: [
      {
        type: "ImageUpload",
        field: "imageUrl",
        value: componentItem.config.imageUrl,
        col: {
          span: 24,
        },
        props: {
          action: "/",
          listType: "picture-card",
          autoUpload: false,
          limit: 1,
          onSuccess:
            "$FNX:const res = $inject.args[0];\nconst file = $inject.args[1];\n\nfile.url = res.data.url;",
        },
        on: {
          change: (value) => {
            console.log(value);
            formchange("config:imageUrl", value);
          },
        },
      },
      {
        type: "radio",
        field: "adaptation",
        title: "图片适应方式",
        value: componentItem.config.adaptation,
        options: [
          {
            label: "适应组件",
            value: "adaptation",
          },
          {
            label: "原始尺寸",
            value: "original",
          },
          {
            label: "等比适应",
            value: "equiratio",
          },
        ],
        on: {
          change: (value) => {
            formchange("config:adaptation", value);
          },
        },
      },
    ],
  });

  return [title.value, padding.value, border.value, picture.value];
};
