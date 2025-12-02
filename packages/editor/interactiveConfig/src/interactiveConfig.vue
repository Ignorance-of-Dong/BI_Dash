<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:03:01
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 15:25:19
 * @Description: 
-->
<template>
  <div class="form-create-container padding-horizontal-8">
    <div class="form-create-warpper">
      <el-scrollbar>
        <formCreate
          :rule="rule"
          :option="options"
          v-model="formData"
          v-model:api="formApi"
        ></formCreate>
      </el-scrollbar>
    </div>
  </div>
</template>
<script setup>
// 导入 FormCreate
import formCreate from "@form-create/element-ui";
import formCrate from "@form-create/element-ui";
import { ref, createApp, computed, watch } from "vue";
import { interactiveConfigProps } from "./type";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { useEditorStyleConfig } from "@factverse-bi/editor/config";
import install from "@form-create/element-ui/auto-import";
import "../style";

formCreate.use(install);

const formApi = ref({});
const formData = ref({});
const activeNames = ref([]);
const editorDataStore = useEditorDataStore();
const props = defineProps(interactiveConfigProps);

defineOptions({
  name: "FbInteractiveConfig",
});

const rule = ref([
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
        formchange("config:buttonContent", value);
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
        formchange("config:triggerMode", value);
      },
    },
  },
  {
    type: "select",
    field: "actionType",
    title: "行为",
    value: "jumpSandbox",
    col: {
      span: 24,
    },
    options: [
      {
        label: "跳转子沙盘",
        value: "jumpSandbox",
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
        formchange("config:actionType", value);
      },
    },
    control: [
      {
        handle(val) {
          return val == "jumpSandbox";
        },
        rule: [
          // 跳转子沙盘 - 沙盘下拉列表
          {
            type: "select",
            field: "sandboxId",
            title: "沙盘",
            value: "",
            col: {
              span: 24,
            },
            options: [], // 需要动态加载沙盘列表
            if: () => formData.value.actionType === "jumpSandbox",
            on: {
              change: (value) => {
                formchange("config:sandboxId", value);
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
            if: () => formData.value.actionType === "jumpLink",
            on: {
              change: (value) => {
                formchange("config:linkMode", value);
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
            if: () => formData.value.actionType === "jumpLink",
            on: {
              change: (value) => {
                formchange("config:linkAddress", value);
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
            if: () => formData.value.actionType === "openFile",
            on: {
              change: (value) => {
                formchange("config:fileUpload", value);
              },
            },
          },
        ],
      },
    ],
  },

  // 跳转超链接 - 跳转方式

  // 打开文件 - 文件上传
]);

const styleConfigData = computed(() => {
  if (editorDataStore.curComponent) {
    return props.styleConfig(formchange, editorDataStore.curComponent);
  } else {
    return useEditorStyleConfig(formchange) || [];
  }
});

const formchange = (type, val) => {
  if (editorDataStore.curComponent) {
    editorDataStore.updateShapeStyle(type, val);
  } else {
    editorDataStore.updateSheetStyle(type, val);
  }
};
watch(
  () => styleConfigData.value,
  () => {
    const config = styleConfigData.value;
    const configId = [];
    config.forEach((item) => {
      configId.push(item.id);
    });
    activeNames.value = configId;
  },
  {
    deep: true,
    immediate: true,
  }
);

const options = ref({
  // 表单提交事件
  form: {
    labelPosition: "top",
  },
  row: {
    gutter: 12,
  },
  col: {
    span: 12,
  },
  submitBtn: false,
});

// 监听 actionType 变化，刷新表单以显示/隐藏相关字段
watch(
  () => formData.value.actionType,
  () => {
    if (formApi.value && formApi.value.refresh) {
      formApi.value.refresh();
    }
  }
);
</script>

<style>
.form-create-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  .form-create-warpper {
    flex: 1;
    overflow: hidden;
  }
  .submit-container {
    height: 50px;
    .el-button {
      width: 100%;
    }
  }
}
</style>
