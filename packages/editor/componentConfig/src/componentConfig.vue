<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:03:01
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 10:08:17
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
        <FbBaseStyleConfig v-if="tab.name == 'propertiesStyle'" />
        <FbInteractiveConfig v-if="tab.name == 'interactive'" />
        <FbBaseDataConfig v-if="tab.name == 'dataConfig'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script setup>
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
const activeName = ref("propertiesStyle");

const hasStyleConfig = computed(() => {
  return getComponentStyleConfig(editorDataStore.curComponent.component);
});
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
  if (tabs.length) {
    activeName.value = tabs[0].name;
  }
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
