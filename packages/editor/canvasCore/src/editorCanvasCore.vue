<!--
 * @Author: zhangzheng
 * @Date: 2025-09-29 15:57:43
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 17:26:38
 * @Description: 编辑器画布核心组件 - 负责渲染画布和组件
-->

<template>
  <div
    :id="canvasElementId"
    :class="[ns.b(), canvasClasses]"
    :style="canvasStyle"
    :canvasId="canvasId"
  >
    <!-- 沙盘可拖拽区域预显示 -->

    <FbEditorShape
      v-for="(componentItem, componentIndex) in components"
      :id="componentItem.id"
      :canvas-id="canvasId"
      :key="componentItem.id"
      :default-style="componentItem.style"
      :style="getShapeStyle(componentItem)"
      :element="componentItem"
      :index="componentIndex"
      @componnetClick="handleComponentsClick(componentItem)"
      :class="getShapeClassList(componentItem)"
    >
      <component
        :editing="editorDataStore.curComponent?.id == componentItem.id"
        :is="componentItem.component"
        :id="getComponentElementId(componentItem.id)"
        :scale="currentSheet.sandboxCanvasStyle.scale"
        :config="componentItem.config"
        :style="getComponentStyle(componentItem.style)"
        :componentInfo="componentItem"
      />
    </FbEditorShape>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, toRefs } from "vue";
import type { StyleValue } from "vue";
import { CANVAS_CONSTANTS, NEED_UNIT } from "@factverse-bi/constants/editor";
import { useNamespace } from "@factverse-bi/hooks";
// 样式工具函数
import {
  getCanvasStyle,
  getShapeItemStyle,
} from "@factverse-bi/utils/editor/styleGenerator";
import { changeStyleWithScale } from "@factverse-bi/utils/editor/mathUtils";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { FbEditorShape } from "@factverse-bi/editor";
import {
  editorCanvasCoreEmits,
  editorCanvasCoreProps,
  CanvasStyleObject,
  ShapeStyle,
  ComponentStyleObject,
  ShapeClassList,
} from "./type";
import type {
  ComponentData,
  ComponentStyle,
  EditMode,
} from "@factverse-bi/store/editor/type";
import "../style";
const ns = useNamespace("editor-canvas");

defineOptions({
  name: "FbEditorCanvasCore",
});

const currentSpaceId = computed(() => {
  return editorDataStore.curSpacesId;
});

const currentSheetId = computed(() => {
  if (!editorDataStore.spaces) return "";
  return editorDataStore.spaces[currentSpaceId.value].sandbox.curSheetId;
});

const currentSheet = computed(() => {
  if (!editorDataStore.spaces) return null;
  return editorDataStore.spaces[currentSpaceId.value].sandbox.sandboxSheets[
    currentSheetId.value
  ];
});

// Props 定义
const props = defineProps(editorCanvasCoreProps);
const emit = defineEmits(editorCanvasCoreEmits);

// Store 实例
const editorDataStore = useEditorDataStore();
// 直接使用store中的响应式数据
const editMode = computed<EditMode>(() => editorDataStore.editMode);

// 响应式 Props
const { canvasId, canvasConfig } = toRefs(props);

// 计算属性

/** 画布元素 ID */
const canvasElementId = computed<string>(() => {
  return `${CANVAS_CONSTANTS.EDITOR_DOM_PREFIX}${canvasId.value}`;
});

/** 画布样式 */
const canvasStyle = computed<StyleValue>(() => {
  const baseStyle = getCanvasStyle(canvasConfig.value, canvasId.value);
  if (editorDataStore.mode === "sandbox") {
    return {
      ...baseStyle,
      width: `100%`,
      height: `100%`,
    };
  } else {
    const scaledWidth = changeStyleWithScale(
      canvasConfig.value.width,
      canvasConfig.value.scale
    );
    const scaledHeight = changeStyleWithScale(
      canvasConfig.value.height,
      canvasConfig.value.scale
    );

    return {
      ...baseStyle,
      width: `${scaledWidth}px`,
      height: `${scaledHeight}px`,
    };
  }
});

/** 画布CSS类 */
const canvasClasses = computed<Record<string, boolean>>(() => ({
  [ns.m("edit")]: editMode.value === "edit",
  [ns.m("preview")]: editMode.value === "preview",
}));

// 方法
/** 获取形状项样式 */

const getShapeStyle = (componentItem: ComponentData): ShapeStyle => {
  // 获取基础样式（不修改原始数据）
  const baseStyle = getShapeItemStyle(componentItem);

  // 如果是沙盒模式，需要应用 sandboxCanvasStyle 缩放比例
  if (editorDataStore.mode === "sandbox") {
    // 使用 sandboxCanvasStyle 中的缩放比例
    const sandboxScale = currentSheet.value.sandboxCanvasStyle.scale || 1;
    const scaledStyle: ShapeStyle = { ...baseStyle };
    for (const styleKey in componentItem.style) {
      if (NEED_UNIT.includes(styleKey)) {
        scaledStyle[styleKey] = `${
          componentItem.style[styleKey] * sandboxScale
        }px`;
      } else {
        scaledStyle[styleKey] = componentItem.style[styleKey];
      }
    }
    return scaledStyle;
  }

  return baseStyle;
};

/** 获取组件样式 */
const getComponentStyle = (_style: ComponentStyle): ComponentStyleObject => {
  // return getStyle(style) || {};
  return {};
};

/** 获取形状CSS类 */
const getShapeClassList = (componentItem: ComponentData): ShapeClassList => ({
  [ns.e("shape-locked")]: componentItem.isLock && editMode.value === "edit",
  [ns.e("shape-editing")]: componentItem.editing,
  [ns.e("shape-resizing")]: componentItem.resizing,
  [ns.e("shape-dragging")]: componentItem.dragging,
});

/** 获取组件元素 ID */
const getComponentElementId = (componentId: string): string => {
  return `${CANVAS_CONSTANTS.COMPONENT_DOM_PREFIX}${componentId}`;
};

// 生命周期
onMounted(() => {
  // 初始化编辑器DOM引用
  editorDataStore.getEditor(canvasId.value);
});

// 双击
const handleComponentsClick = (componentItem: ComponentData): void => {
  emit("componnetClick", componentItem);
};
</script>
