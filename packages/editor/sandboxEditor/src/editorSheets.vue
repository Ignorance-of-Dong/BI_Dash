<!--
 * @Date: 2025-11-13 18:15:28
 * @LastEditTime: 2025-11-17 11:27:50
 * @Description: 
-->
<template>
  <div :class="ns.e('sheets')">
    <div :class="ns.e('sheet-item-container')">
      <el-scrollbar>
        <div
          :class="{
            [ns.e('sheet-item')]: true,
            [ns.e('sheet-item-active')]: sheet.id == editorDataStore.curSheetId,
          }"
          v-for="sheet in editorDataStore.sandboxSheets"
          @click="handleSheetItemClick(sheet)"
          @dblclick="handleRenameSheet(sheet)"
          :key="sheet.id"
        >
          <el-input
            @blur="handleResetSheetEditStatus(sheet)"
            @keyup.enter="handleResetSheetEditStatus(sheet)"
            v-model="sheet.name"
            v-if="sheet.isEdit"
          />
          <div :class="ns.e('sheet-item-name')" v-else>
            <span>{{ sheet.name }}</span>
            <el-icon
              :class="ns.e('sheet-item-close')"
              @click="handleDeleteSheet(sheet)"
            >
              <Close />
            </el-icon>
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div
      :class="{
        [ns.e('sheet-item')]: true,
      }"
      @click="handleSheetAdd"
    >
      +
    </div>
  </div>
</template>
<script setup lang="ts">
import { clone } from "ramda";
import { v4 as uuidv4 } from "uuid";
import { Close } from "@element-plus/icons-vue";
import { useNamespace } from "@factverse-bi/hooks";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { SandboxSheet } from "packages/store/editor/type";
import { SANDBOX_CONSTANTS } from "@factverse-bi/constants/editor";

const ns = useNamespace("sandbox-editor");
const editorDataStore = useEditorDataStore();

// ==================== Sheet 操作相关 ====================
/**
 * 重命名 Sheet
 */
const handleRenameSheet = (sheet) => {
  sheet.isEdit = true;
};

/**
 * 重置 Sheet 编辑状态
 */
const handleResetSheetEditStatus = (sheet) => {
  sheet.isEdit = false;
};

/**
 * 添加新 Sheet
 */
const handleSheetAdd = () => {
  const sandboxSheetsLength = Object.keys(editorDataStore.sandboxSheets).length;
  const sheet = {
    id: uuidv4(),
    name: "Sheet " + (sandboxSheetsLength + 1),
    isEdit: false,
    sandboxCanvas: clone(SANDBOX_CONSTANTS),
    sandboxCanvasStyle: {
      width: 1920,
      height: 1080,
      scale: 1,
      widthScale: 1,
      heightScale: 1,
    },
  };
  editorDataStore.addSandboxSheets(sheet);
};

/**
 * 删除 Sheet
 * @param item
 */
const handleDeleteSheet = (item) => {
  editorDataStore.deleteSandboxSheets(item.id);
};

/**
 * 点击 Sheet 项
 */
const handleSheetItemClick = (item: SandboxSheet) => {
  editorDataStore.setCurSheetId(item.id);
};
</script>
