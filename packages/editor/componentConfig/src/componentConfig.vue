<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:03:01
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 17:51:46
 * @Description: 
-->
<template>
  <div class="component-config">
    <el-tabs v-model="activeName">
      <el-tab-pane
        v-for="tab in configTabs"
        :key="tab"
        :label="t(`bi.editor.fields.${tab}`)"
        :name="tab"
      >
        <FbBaseStyleConfig v-if="tab == 'propertiesStyle'" />
        <FbInteractiveConfig v-if="tab == 'interactive'" />
        <FbBaseDataConfig v-if="tab == 'dataConfig'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script setup>
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { ref } from "vue";
import {
  FbBaseStyleConfig,
  FbInteractiveConfig,
  FbBaseDataConfig,
  getComponentStyleConfig,
  getComponentInteractiveConfig,
  getComponentDataConfig,
} from "@factverse-bi/editor";
import { getComponentsKey } from "@factverse-bi/utils";
import { useLocale } from "@factverse-bi/hooks";
const { t } = useLocale();

const editorDataStore = useEditorDataStore();
const activeName = ref("propertiesStyle");

const hasStyleConfig = computed(() => {
  return getComponentStyleConfig(editorDataStore.curComponent.component);
});
const configTabs = computed(() => {
  const keys = getComponentsKey();
  if (keys.length) {
    activeName.value = keys[0];
  }
  return keys;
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
