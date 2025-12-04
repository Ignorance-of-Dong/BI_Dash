/*
 * @Author: zhangzheng
 * @Date: 2025-12-03 10:13:52
 * @Description:
 * @LastEditTime: 2025-12-04 11:40:40
 * @LastEditors: zhangzheng
 */

import { PRE_DEFINE_COLORS } from "@factverse-bi/constants";
import { useLocale } from "@factverse-bi/hooks";
import { ref } from "vue";

export const baseStyleConfig = (formchange, componentItem) => {
  const { t } = useLocale();

  const padding = ref({
    name: t("bi.editor.fields.padding"),
    id: "padding",
    rule: [
      {
        type: "inputNumber",
        props: {
          controlsPosition: "right",
        },
        field: "paddingTop",
        title: t("bi.editor.fields.paddingTop"),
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
        title: t("bi.editor.fields.paddingBottom"),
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
        title: t("bi.editor.fields.paddingRight"),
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
        title: t("bi.editor.fields.paddingLeft"),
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
    name: t("bi.editor.fields.border"),
    id: "border",
    rule: [
      {
        type: "colorPicker",
        field: "borderColor",
        title: t("bi.editor.fields.color"),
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
        title: t("bi.editor.fields.borderRadius"),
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
        title: t("bi.editor.fields.style"),
        options: [
          {
            label: t("bi.editor.fields.solidLine"),
            value: "solid",
          },
          {
            label: t("bi.editor.fields.dashedLine"),
            value: "dashed",
          },
          {
            label: t("bi.editor.fields.dottedLine"),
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
        title: t("bi.editor.fields.lineWidth"),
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
  return [padding.value, border.value];
};
