<!--
 * @Author: zhangzheng
 * @Date: 2025-09-29 14:57:20
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 17:04:10
 * @Description: 
-->
<template>
  <div
    class="dash-editor-header-main"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
  >
    <div class="dash-editor-header-name" draggable="true" data-id="image">
      <!-- <TestRect /> -->
      <image />
    </div>
    <div class="spacer"></div>
    <FbEditorComponentsLibary>
      <el-button>组件</el-button>
    </FbEditorComponentsLibary>
    <el-button type="primary" @click="handlePreview">预览</el-button>
    <!-- <el-button
      type="primary"
      @click="handleUndo"
      :disabled="editorDataStore.sandboxCanvasSnapshotIndex <= 0"
      >撤销</el-button
    > -->
    <!-- <el-button
      type="primary"
      @click="handleRedo"
      :disabled="
        editorDataStore.sandboxCanvasSnapshotIndex >=
        editorDataStore.sandboxCanvasSnapshot.length - 1
      "
      >重做</el-button
    > -->
  </div>
</template>
<script setup lang="ts">
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { FbEditorComponentsLibary } from "factverse-bi";

const editorDataStore = useEditorDataStore();

const emit = defineEmits<{
  (e: "preview"): void;
}>();
const handleDragStart = (e: DragEvent) => {
  e && e.dataTransfer && e.dataTransfer.setData("id", "image");
  editorDataStore.setDragStatus("dragIn");
};

const handlePreview = () => {
  emit("preview");
};

const handleDragEnd = () => {
  editorDataStore.setDragStatus("dragOut");
};

const handleUndo = () => {
  editorDataStore.undoSandboxSnapshot();
};

const handleRedo = () => {
  editorDataStore.redoSandboxSnapshot();
};
</script>

<style>
.dash-editor-header-main {
  height: 64px;
  display: flex;
  background-color: #ccc;
  position: relative;
  overflow: hidden;
  .spacer {
    flex: 1;
  }
  .dash-editor-header-name {
    color: #fff;
    border: 1px solid #fff;
    padding: 10px;
    width: 100px;
    height: 100px;
    background-color: #fff;
  }
}
</style>
