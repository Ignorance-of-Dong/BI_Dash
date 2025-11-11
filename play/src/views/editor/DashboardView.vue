<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:01:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-11 10:02:55
 * @Description: 
-->
<template>
  <div class="dashboard-view">
    <FbSandboxEditor :componentList="componentList" ref="sandboxEditorRef">
      <template #header>
        <DashEditorHeader @preview="handlePreview" />
      </template>
    </FbSandboxEditor>
  </div>
</template>
<script setup lang="ts">
import { FbSandboxEditor } from "factverse-bi";
import { ref } from "vue";
import DashEditorHeader from "./DashEditorHeader.vue";
import { componentList } from "./cursorComponent/config";

const sandboxEditorRef = ref<any>(null);
const handlePreview = () => {
  sandboxEditorRef.value.handlePreview();
};
</script>
<style lang="scss" scoped>
.dashboard-view {
  width: 100vw;
  height: 100vh;
  background-color: #f0f2f5;
  overflow: hidden;
}
</style>
