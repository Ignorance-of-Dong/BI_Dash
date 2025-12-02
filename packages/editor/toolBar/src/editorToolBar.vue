<!--
 * @Author: zhangzheng
 * @Date: 2025-09-30 15:29:27
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-24 18:25:49
 * @Description: 
-->
<template>
  <el-row :class="[ns.b()]">
    <div :class="ns.e('scale-area')">
      <el-input-number
        @keydown.stop
        @keyup.stop
        v-model="scale"
        effect="dark"
        :min="10"
        :max="200"
        size="small"
        controls-position="right"
        @change="handleScaleChange()"
        :class="ns.e('scale-input')"
      />

      <el-icon
        @click="scaleDecrease(1)"
        :class="ns.e('icon')"
        style="margin-right: 12px"
      >
        <ZoomOut
      /></el-icon>
      <el-slider
        style="width: 100px; margin-right: 12px"
        v-model="scale"
        :min="10"
        :max="200"
        tooltip-theme="light"
        @change="handleScaleChange()"
        size="small"
      />
      <el-icon @click="scaleIncrease(1)" :class="ns.e('icon')">
        <ZoomIn />
      </el-icon>
      <el-divider direction="vertical" :class="ns.e('divider-scale')" />
      <el-tooltip
        effect="light"
        :content="t('visualization.locate_tips')"
        placement="top"
      >
        <el-icon
          @click="reposition"
          :class="ns.e('icon')"
          style="margin-right: 12px"
          ><FullScreen
        /></el-icon>
      </el-tooltip>
    </div>
  </el-row>
</template>

<script setup lang="ts">
import { FullScreen, ZoomOut, ZoomIn } from "@element-plus/icons-vue";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { ref, onMounted, onUnmounted, nextTick, toRef } from "vue";
import { clone } from "ramda";
import type { Ref } from "vue";
import type {
  CanvasStyleData,
  ComponentData,
  EditMode,
} from "@factverse-bi/store/editor/type";

import { useEmitt, useNamespace } from "@factverse-bi/hooks";
import { SCALE_CONSTANTS, TOOLBAR_EVENTS } from "./type";

import "../style";

const ns = useNamespace("editor-toolbar");

// ==================== Store 和响应式数据 ====================
const editorDataStore = useEditorDataStore();
const canvasStyleData: Ref<CanvasStyleData> = toRef(
  editorDataStore,
  "canvasStyleData"
);
const editMode: Ref<EditMode> = toRef(editorDataStore, "editMode");
const scale = ref<number>(SCALE_CONSTANTS.DEFAULT_SCALE);
const scaleChangeReady = ref<boolean>(true);

defineOptions({
  name: "FbEditorToolBar",
});

/**
 * 国际化翻译函数（临时实现）
 * @param key - 翻译键
 * @returns 翻译后的文本
 */
const t = (key: string): string => key;

// ==================== 缩放相关函数 ====================

/**
 * 根据缩放值改变组件大小
 * @param scaleValue - 新的缩放值
 */
const changeComponentsSizeWithScale = (scaleValue: number): void => {
  const componentDataCopy: ComponentData[] = clone(
    editorDataStore.componentData
  );
  editorDataStore.setComponentData(componentDataCopy);

  // 更新画布数组后，需要重新设置当前组件，否则在改变比例后，直接拖动圆点改变组件大小不会生效
  const currentIndex = editorDataStore.curComponentIndex;
  if (
    currentIndex !== null &&
    currentIndex >= 0 &&
    currentIndex < editorDataStore.componentData.length
  ) {
    editorDataStore.setCurComponent({
      component: editorDataStore.componentData[currentIndex],
      index: currentIndex,
    });
  }

  // 分开保存初始化宽高比例
  editorDataStore.setCanvasStyle({
    ...canvasStyleData.value,
    scaleWidth: scaleValue,
    scaleHeight: scaleValue,
    scale: scaleValue,
  });
};

/**
 * 处理缩放变化（带防抖）
 */
const handleScaleChange = (): void => {
  if (scaleChangeReady.value) {
    scaleChangeReady.value = false;
    setTimeout(() => {
      // 画布比例设一个最小值，不能为 0
      scale.value = ~~scale.value || SCALE_CONSTANTS.MIN_SCALE;
      scale.value = Math.max(
        SCALE_CONSTANTS.MIN_SCALE,
        Math.min(SCALE_CONSTANTS.MAX_SCALE, scale.value)
      );
      changeComponentsSizeWithScale(scale.value);
      scaleChangeReady.value = true;
    }, SCALE_CONSTANTS.SCALE_CHANGE_DEBOUNCE);
  }
};

/**
 * 减小缩放
 * @param speed - 缩放步长，默认为 1
 */
const scaleDecrease = (
  speed: number = SCALE_CONSTANTS.NORMAL_SCALE_STEP
): void => {
  if (scale.value > SCALE_CONSTANTS.MIN_SCALE) {
    scale.value = scale.value - speed;
    handleScaleChange();
  }
};

/**
 * 增大缩放
 * @param speed - 缩放步长，默认为 1
 */
const scaleIncrease = (
  speed: number = SCALE_CONSTANTS.NORMAL_SCALE_STEP
): void => {
  if (scale.value < SCALE_CONSTANTS.MAX_SCALE) {
    scale.value = scale.value + speed;
    handleScaleChange();
  }
};

/**
 * 重新定位画布到中心位置
 */
const reposition = (): void => {
  useEmitt().emitter.emit(TOOLBAR_EVENTS.INIT_SCROLL);
};

// ==================== 鼠标滚轮事件处理 ====================

/**
 * 处理鼠标滚轮事件（Ctrl + 滚轮缩放）
 * @param e - 滚轮事件
 */
const handleMouseWheel = (e: WheelEvent): void => {
  // 预览模式下或同时有水平和垂直滚动时不处理
  if (
    editMode.value === "preview" ||
    (Math.abs(e.deltaX) !== 0 && Math.abs(e.deltaY) !== 0)
  ) {
    return;
  }

  // Ctrl + 滚轮进行缩放
  if (e.ctrlKey) {
    if (e.deltaY > 0) {
      // 向内滚动 - 缩小
      scaleDecrease(SCALE_CONSTANTS.FAST_SCALE_STEP);
      e.stopPropagation();
      e.preventDefault();
    } else if (e.deltaY < 0) {
      // 向外滚动 - 放大
      scaleIncrease(SCALE_CONSTANTS.FAST_SCALE_STEP);
      e.stopPropagation();
      e.preventDefault();
    }
  }
};

// ==================== 生命周期钩子 ====================

/**
 * 组件挂载后的初始化操作
 */
onMounted(() => {
  // 监听鼠标滚轮事件
  window.addEventListener("wheel", handleMouseWheel, { passive: false });

  // 延迟初始化缩放值
  setTimeout(() => {
    scale.value = canvasStyleData.value.scale;
    nextTick(() => {
      useEmitt().emitter.emit(TOOLBAR_EVENTS.INIT_SCROLL);
    });
  }, SCALE_CONSTANTS.INIT_DELAY);

  // 注册画布滚动还原事件监听
  useEmitt({
    name: TOOLBAR_EVENTS.CANVAS_SCROLL_RESTORE,
    callback: (): void => {
      // 用于全屏后还原编辑状态大小
      changeComponentsSizeWithScale(scale.value);
    },
  });
});

/**
 * 组件卸载前的清理操作
 */
onUnmounted(() => {
  window.removeEventListener("wheel", handleMouseWheel);
});

defineExpose({
  changeComponentsSizeWithScale,
});
</script>
