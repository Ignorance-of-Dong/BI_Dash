<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:03:01
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 10:28:48
 * @Description: 
-->
<template>
  <div class="form-create-container padding-horizontal-8">
    <div class="form-create-warpper">
      <el-scrollbar>
        <formCreate
          :rule="interactiveConfigData"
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
import { getComponentInteractiveConfig } from "./index";

formCreate.use(install);

const formApi = ref({});
const formData = ref({});
const activeNames = ref([]);
const editorDataStore = useEditorDataStore();
const props = defineProps(interactiveConfigProps);

defineOptions({
  name: "FbInteractiveConfig",
});

const interactiveConfigData = computed(() => {
  if (editorDataStore.curComponent) {
    const interactiveConfig = getComponentInteractiveConfig(
      editorDataStore.curComponent.component
    );
    return interactiveConfig(formchange, editorDataStore.curComponent);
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
