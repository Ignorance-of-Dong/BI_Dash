/*
 * @Date: 2025-11-17 17:48:20
 * @LastEditTime: 2025-11-17 17:48:23
 * @Description:
 */
import { ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const options = ref({});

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
      value: "0",
    },
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "paddingTop",
      title: t("bi.editor.fields.paddingBottom"),
      value: "0",
    },
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "paddingTop",
      title: t("bi.editor.fields.paddingRight"),
      value: "0",
    },
    {
      type: "inputNumber",
      props: {
        controlsPosition: "right",
      },
      field: "paddingTop",
      title: t("bi.editor.fields.paddingLeft"),
      value: "0",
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
      title: t("bi.editor.fields.borderRadius"),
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
      title: t("bi.editor.fields.style"),
      options: [
        {
          label: t("bi.editor.fields.solidLine"),
          value: "solid",
        },
        {
          label: t("bi.editor.fields.dashedLine"),
          value: "2",
        },
        {
          label: t("bi.editor.fields.dottedLine"),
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
      title: t("bi.editor.fields.lineWidth"),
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
  name: t("bi.editor.fields.background"),
  id: "backgroud",
  rule: [
    {
      type: "radio",
      field: "backgroudType",
      options: [
        {
          label: t("bi.editor.fields.color"),
          value: "color",
        },
        {
          label: t("bi.editor.fields.image"),
          value: "image",
        },
        {
          label: t("bi.editor.fields.border"),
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
                  label: t("bi.editor.fields.solidLine"),
                  value: "solid",
                },
                {
                  label: t("bi.editor.fields.dashedLine"),
                  value: "2",
                },
                {
                  label: t("bi.editor.fields.dottedLine"),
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
