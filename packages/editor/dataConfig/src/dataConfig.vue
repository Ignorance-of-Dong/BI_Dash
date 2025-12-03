<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:03:01
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 10:32:59
 * @Description: 
-->
<template>
  <div class="form-create-container padding-horizontal-8">
    <div class="form-create-warpper">
      <el-scrollbar>
        <formCreate
          :rule="dataConfig"
          :option="options"
          v-model="formData"
          v-model:api="formApi"
        ></formCreate>
      </el-scrollbar>
    </div>
    <div class="submit-container">
      <el-button type="primary">tijiao </el-button>
    </div>
  </div>
</template>
<script setup>
// 导入 FormCreate
import formCreate from "@form-create/element-ui";
import formCrate from "@form-create/element-ui";
import { ref, createApp } from "vue";
import { editorToolBarProps } from "./type";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import imageUpload from "./imageUpload.vue";
import { useEditorStyleConfig } from "@factverse-bi/editor/config";
import install from "@form-create/element-ui/auto-import";
import "../style";
import draggablePanel from "./draggablePanel.vue";
import { getComponentDataConfig } from "./index";

formCreate.use(install);

formCrate.component("ImageUpload", imageUpload);
formCrate.component("draggablePanel", draggablePanel);

const formApi = ref({});
const formData = ref({});
const activeNames = ref([]);
const editorDataStore = useEditorDataStore();
const props = defineProps(editorToolBarProps);

defineOptions({
  name: "FbDataConfig",
});

const dataConfig = computed(() => {
  if (editorDataStore.curComponent) {
    const componentDataConfig = getComponentDataConfig(
      editorDataStore.curComponent.component
    );
    return componentDataConfig(formchange, editorDataStore.curComponent);
  } else {
    return [];
  }
});

const formchange = (type, val) => {
  if (editorDataStore.curComponent) {
    editorDataStore.updateShapeStyle(type, val);
  } else {
    editorDataStore.updateSheetStyle(type, val);
  }
};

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
