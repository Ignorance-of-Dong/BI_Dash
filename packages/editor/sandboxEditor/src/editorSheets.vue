<!--
 * @Date: 2025-11-13 18:15:28
 * @LastEditTime: 2025-11-27 16:42:31
 * @Description: 
-->
<template>
  <div :class="ns.e('sheets')">
    <div :class="ns.e('sheet-item-container')">
      <el-scrollbar>
        <div
          :class="{
            [ns.e('sheet-item')]: true,
            [ns.e('sheet-item-active')]: sheet.id == currentSheetId,
          }"
          v-for="sheet in sheetsData"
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
import { computed } from "vue";
import { Close } from "@element-plus/icons-vue";
import { useNamespace } from "@factverse-bi/hooks";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { SandboxSheet } from "@factverse-bi/store/editor/type";
import { BASE_SHEETS, SANDBOX_CONSTANTS } from "@factverse-bi/constants/editor";
import "../style";

defineOptions({
  name: "FbEditorSheets",
});
const ns = useNamespace("sandbox-editor");
const editorDataStore = useEditorDataStore();

const currentSpaceId = computed(() => {
  return editorDataStore.curSpacesId;
});

const currentSheetId = computed(() => {
  if (!editorDataStore.spaces) return "";
  return editorDataStore.spaces[currentSpaceId.value].sandbox.curSheetId;
});

const sheetsData = computed(() => {
  if (!editorDataStore.spaces) return {};
  return editorDataStore.spaces[currentSpaceId.value].sandbox.sandboxSheets;
});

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
  const sandboxSheetsLength = Object.keys(sheetsData.value).length;
  const sheet = clone(BASE_SHEETS);
  sheet.id = uuidv4();
  sheet.name = "Sheet " + (sandboxSheetsLength + 1);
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
