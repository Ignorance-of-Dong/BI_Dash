<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:01:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-20 14:09:29
 * @Description: 
-->
<template>
  <div class="dashboard-view">
    <FbSandboxEditor
      :componentList="componentList"
      ref="sandboxEditorRef"
      @componnetClick="handleComponentClick"
    >
      <template #header>
        <DashEditorHeader @preview="handlePreview" />
      </template>
    </FbSandboxEditor>
    <!-- <el-drawer v-model="drawer" title="I am the title" width="200">
      <FbBaseStyleConfig :styleConfig="curComponentStylleConfig" />
    </el-drawer> -->
  </div>
</template>
<script setup lang="ts">
import {
  FbSandboxEditor,
  FbBaseStyleConfig,
  componentsAboutCategory,
} from "factverse-bi";
import { ref } from "vue";
import DashEditorHeader from "./DashEditorHeader.vue";
import { componentList } from "./cursorComponent/config";
import { getComponentStyleConfig } from "@factverse-bi/editor/styleConfig/src";

// componentsAboutCategory
console.log(componentsAboutCategory);

const sandboxEditorRef = ref<any>(null);
const handlePreview = () => {
  sandboxEditorRef.value.handlePreview();
};
const drawer = ref(false);

const curComponentStylleConfig = ref();
const handleComponentClick = (componentItem) => {
  console.log(componentItem, "componentItem");
  curComponentStylleConfig.value = getComponentStyleConfig(componentItem.name);
  drawer.value = true;
};
</script>
<style lang="scss" scoped>
.dashboard-view {
  width: 100vw;
  height: 100vh;
  background-color: #f0f2f5;
  overflow: hidden;
}
.base-style {
  width: 300px;
  height: 100%;
  border: 1px solid #ccc;
  // padding: 10px;
}
</style>
