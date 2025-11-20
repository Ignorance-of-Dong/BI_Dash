<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:03:01
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-19 14:57:22
 * @Description: 
-->
<template>
  <div class="form-create-container">
    <el-collapse v-model="activeNames" expand-icon-position="left">
      <el-collapse-item
        :title="rulesItem.name"
        :name="rulesItem.id"
        v-for="(rulesItem, index) in styleConfigData"
        :key="index"
        class="form-collapse-item"
      >
        <formCreate
          :rule="rulesItem.rule"
          :option="options"
          v-model="formData"
          v-model:api="formApi"
        ></formCreate>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script setup>
// 导入 FormCreate
import formCreate from "@form-create/element-ui";
import formCrate from "@form-create/element-ui";
import { ref } from "vue";
import { editorToolBarProps } from "./type";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import imageUpload from "./imageUpload.vue";

formCrate.component("ImageUpload", imageUpload);

const formApi = ref({});
const formData = ref({});
const activeNames = ref([]);
const editorDataStore = useEditorDataStore();
const props = defineProps(editorToolBarProps);

const styleConfigData = computed(() => {
  if (editorDataStore.curComponent) {
    return props.styleConfig(formchange, editorDataStore.curComponent);
  } else {
    return [];
  }
});

const formchange = (type, val) => {
  editorDataStore.updateShapeStyle(type, val);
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
</script>

<style>
.form-create-container {
  .el-collapse-item__header {
    height: 40px;
    line-height: 40px;
    padding: 0 8px;
    background-color: #f1f1f1;
  }
}
.form-collapse-item {
  .el-collapse-item__content {
    padding: 10px;
  }
  .el-color-picker {
    width: 100%;
    .el-color-picker__trigger {
      width: 100%;
      .el-color-picker__icon {
        display: none;
      }
    }
  }
}
</style>
