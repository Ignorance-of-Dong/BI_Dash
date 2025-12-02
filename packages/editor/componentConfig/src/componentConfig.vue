<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:03:01
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 17:03:29
 * @Description: 
-->
<template>
  <div class="component-config">
    <el-tabs v-model="activeName">
      <el-tab-pane
        v-for="tab in configTabs"
        :key="tab.name"
        :label="tab.label"
        :name="tab.name"
      >
        <component :is="tab.component" :config="tab.config" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script setup>
const activeName = ref("propertiesStyle");
import { useEditorDataStore } from "@factverse-bi/store/editor";
import {
  FbBaseStyleConfig,
  FbInteractiveConfig,
  FbBaseDataConfig,
  getComponentStyleConfig,
  getComponentInteractiveConfig,
  getComponentDataConfig,
} from "@factverse-bi/editor";
const editorDataStore = useEditorDataStore();

const configTabs = computed(() => {
  const tabs = [];
  if (editorDataStore.curComponent) {
    const componentStyleConfig = getComponentStyleConfig(
      editorDataStore.curComponent.component
    );
    if (componentStyleConfig) {
      tabs.push({
        label: "样式",
        name: "propertiesStyle",
        component: FbBaseStyleConfig,
      });
    }
    const componentInteractiveConfig = getComponentInteractiveConfig(
      editorDataStore.curComponent.component
    );
    if (componentInteractiveConfig) {
      tabs.push({
        label: "交互",
        name: "interactive",
        component: FbInteractiveConfig,
      });
    }
    const componentDataConfig = getComponentDataConfig(
      editorDataStore.curComponent.component
    );
    if (componentDataConfig) {
      tabs.push({
        label: "数据配置",
        name: "dataConfig",
        component: FbBaseDataConfig,
      });
    }
  } else {
    tabs.push({
      label: "样式",
      name: "propertiesStyle",
      component: FbBaseStyleConfig,
    });
  }
  console.log(tabs, "tabs");

  return tabs;
});
</script>
<style lang="scss" scoped>
.component-config {
  width: 100%;
  height: 100%;
  :deep(.el-tabs) {
    height: 100%;
    .el-tabs__nav-wrap {
      padding: 0 8px;
    }
    .el-tabs__item {
      font-size: 13px;
      height: 40px;
    }
    .el-tab-pane {
      height: 100%;
    }
  }
}
</style>
