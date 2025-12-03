<!--
 * @Author: zhangzheng
 * @Date: 2025-10-21 17:19:04
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 15:11:38
 * @Description: 
-->
<template>
  <FbEditorLayout
    :style="{
      '--scale': currentSheet.sandboxCanvasStyle.scale,
    }"
  >
    <template #header>
      <slot name="header" />
    </template>
    <div :class="ns.e('canvas-container')">
      <div :class="ns.e('canvas-wrapper')" ref="canvasContainerRef">
        <div
          :class="ns.e('preview-area')"
          :key="containerScaleUpdateKey"
          :style="getPreviewAreaStyle()"
          @mousedown="handleMouseDown"
        >
          <template v-if="containerScaleUpdateKey && currentSheet">
            <div
              :class="ns.e('preview-area-item')"
              v-for="canvasItem in currentSheet.sandboxCanvas"
              v-show="canvasItem.dragged"
              :key="canvasItem.id"
              :ref="(domRef) => (canvasItemRefsMap[canvasItem.id] = domRef)"
              @drop="handleComponentDrop"
              :id="canvasItem.id"
              :canvasId="canvasItem.id"
              @dragover="handleComponentDragOver"
              :style="getPreviewAreaItemStyle(canvasItem)"
            >
              <div
                :class="ns.e('dragtips-area')"
                :style="getDragTipsAreaStyle(canvasItem)"
                :canvasId="canvasItem.id"
                v-if="shouldShowDragTipsArea(canvasItem)"
              ></div>
              <FbEditorCanvasCore
                class="canvas-core editor-main"
                ref="canvasCoreRef"
                :canvas-id="canvasItem.id"
                @componnet-click="handleComponentsClick"
                :components="canvasItem.components"
                :canvas-style-data="canvasItem"
              />
            </div>
          </template>
        </div>
      </div>
      <editorSheets />
    </div>
    <!-- <FbSandboxPreview
      v-if="isPreviewModeActive"
      v-memo="[isPreviewModeActive]"
      :data="editorDataStore.sandboxSheets[editorDataStore.curSheetId]"
    >
      <template #rightBottom>
        <div>
          <el-button>wwww</el-button>
          <el-button>1111</el-button>
        </div>
      </template>
    </FbSandboxPreview> -->
  </FbEditorLayout>

  <div class="preview-container" ref="previewContainerEl">
    <FbSandboxPreview
      :data="editorDataStore.spaces"
      v-if="isPreviewModeActive"
    />
  </div>
</template>
<script setup lang="ts">
// ==================== Imports ====================
import {
  onMounted,
  onUnmounted,
  ref,
  nextTick,
  computed,
  type Ref,
  provide,
  useTemplateRef,
} from "vue";
import { v4 as uuidv4 } from "uuid";
import { clone } from "ramda";

// Factverse BI Components & Utils
import { FbEditorLayout, FbEditorCanvasCore } from "@factverse-bi/editor";
import { FbSandboxPreview } from "@factverse-bi/preview";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { correctionComponentPosition } from "@factverse-bi/utils/editor/canvasLayoutManager";
import { useNamespace } from "@factverse-bi/hooks";
import editorSheets from "./editorSheets.vue";
import * as BIComponents from "@factverse-bi/components";
// Types & Styles
import {
  sandboxEditorEmits,
  sandboxEditorProps,
  type SandboxCanvas,
  type ComponentTemplate,
  type ComponentItem,
} from "./type";
import "../style";
import { watch } from "vue";
import { BASE_SHEETS, BASE_SPACER_DATA } from "@factverse-bi/constants";
import { useFullscreen } from "@vueuse/core";
// ==================== Props & Store ====================
const ns = useNamespace("sandbox-editor");
defineOptions({
  name: "FbSandboxEditor",
});
const props = defineProps(sandboxEditorProps);
const editorDataStore = useEditorDataStore();

const emit = defineEmits(sandboxEditorEmits);

const BIComponentsList = Object.values(BIComponents).map((item) => {
  return item.componentsInfo || {};
});

const el = useTemplateRef("previewContainerEl");
const { isFullscreen, enter, exit, toggle } = useFullscreen(el);

const initSpaces = () => {
  let virtualSpaces = {};
  if (props.spaces && props.spaces.length) {
    props.spaces.forEach((item) => {
      const spaceData = clone(BASE_SPACER_DATA);
      const sheetData = clone(BASE_SHEETS);
      spaceData.name = item.name;
      sheetData.id = uuidv4();
      spaceData.sandbox.curSheetId = sheetData.id;
      spaceData.sandbox.sandboxSheets[sheetData.id] = sheetData;
      spaceData.sandbox.sandboxCanvasSnapshot[sheetData.id] = [];
      spaceData.sandbox.sandboxCanvasSnapshotIndex[sheetData.id] = -1;
      virtualSpaces[item.id] = spaceData;
    });
    editorDataStore.setCurSpacesId(props.spaces[0].id);
  } else {
    const spacerId = uuidv4();
    const spaceData = clone(BASE_SPACER_DATA);
    const sheetData = clone(BASE_SHEETS);
    sheetData.id = uuidv4();
    spaceData.sandbox.curSheetId = sheetData.id;
    spaceData.sandbox.sandboxSheets[sheetData.id] = sheetData;
    spaceData.sandbox.sandboxCanvasSnapshot[sheetData.id] = [];
    spaceData.sandbox.sandboxCanvasSnapshotIndex[sheetData.id] = -1;
    virtualSpaces[spacerId] = spaceData;
    editorDataStore.setCurSpacesId(spacerId);
  }
  console.log(virtualSpaces, "virtualSpaces");

  editorDataStore.setSpaces(virtualSpaces);
};
initSpaces();

watch(
  () => props.spacesId,
  () => {
    if (props.spacesId) {
      editorDataStore.setCurSpacesId(props.spacesId);
    }
  },
  {
    immediate: true,
  }
);

// ==================== Refs ====================
const canvasContainerRef: Ref<HTMLDivElement | null> = ref(null);
const canvasItemRefsMap: Ref<Record<string, any>> = ref({});
const containerScaleUpdateKey = ref(0);
const isPreviewModeActive = ref(false);

provide(
  "canvasContainerRef",
  computed(() => canvasContainerRef.value)
);

const currentSpaceId = computed(() => {
  return editorDataStore.curSpacesId;
});

const currentSheetId = computed(() => {
  if (!editorDataStore.spaces) return "";
  return editorDataStore.spaces[currentSpaceId.value].sandbox.curSheetId;
});

const currentSheet = computed(() => {
  if (!editorDataStore.spaces || !currentSpaceId.value || !currentSheetId.value)
    return null;

  console.log(editorDataStore.spaces);

  return editorDataStore.spaces[currentSpaceId.value].sandbox.sandboxSheets[
    currentSheetId.value
  ];
});

// ==================== Computed Properties ====================
/**
 * 判断是否使用宽度缩放
 * 当画布总宽度超过容器宽度时，使用宽度缩放
 */
const shouldUseWidthScale = computed(() => {
  if (!containerScaleUpdateKey.value) return false;
  if (!canvasContainerRef.value) return false;
  const containerWidth = canvasContainerRef.value?.offsetWidth || 0;
  const totalCanvasWidth: any = Object.values(
    currentSheet.value.sandboxCanvas
  ).reduce((accumulator, canvas: any) => {
    return accumulator + canvas.width;
  }, 0);

  return (
    totalCanvasWidth * currentSheet.value.sandboxCanvasStyle.heightScale >
    containerWidth + 10
  );
});

// ==================== 拖拽相关 ====================
/**
 * 处理组件拖拽放置
 */
const handleComponentDrop = (event: DragEvent) => {
  event.preventDefault();
  event.stopPropagation();
  const targetCanvasId = (event.currentTarget as HTMLElement).getAttribute(
    "canvasId"
  );
  if (!targetCanvasId) {
    console.warn("未获取到目标画布 ID");
    return;
  }

  const draggedComponentId = event.dataTransfer?.getData("id");
  if (!draggedComponentId) {
    console.warn("未获取到组件信息");
    return;
  }
  const canvasElement =
    editorDataStore.editorMap[targetCanvasId.replace("editor-", "")];
  if (!canvasElement) {
    console.error("未找到画布元素");
    return;
  }
  const canvasBoundingRect = canvasElement.getBoundingClientRect();

  const componentTemplate = BIComponentsList.find(
    (comp) => comp.component == draggedComponentId
  );
  // const componentTemplate = props.componentList.find(
  //   (comp) => comp.component == draggedComponentId
  // );
  const newComponent = clone(componentTemplate);
  if (!newComponent) {
    console.error("未找到对应的组件配置");
    return;
  }

  // 获取缩放比例，反推真实位置和尺寸
  const currentScale = currentSheet.value.sandboxCanvasStyle.scale || 1;

  // 设置组件位置和属性（通过缩放比例反推真实位置）
  newComponent.style.top =
    (event.clientY - canvasBoundingRect.y) / currentScale;
  newComponent.style.left =
    (event.clientX - canvasBoundingRect.x) / currentScale;

  // 反推真实画布尺寸用于边界判断
  const actualCanvasBounds = {
    ...canvasBoundingRect,
    width: canvasBoundingRect.width / currentScale,
    height: canvasBoundingRect.height / currentScale,
  };

  const isPositionValid = correctionComponentPosition(
    newComponent,
    actualCanvasBounds,
    currentSheet.value.sandboxCanvas[targetCanvasId.replace("editor-", "")]
  );
  if (!isPositionValid) {
    return;
  }
  newComponent.id = uuidv4();
  // 添加组件到画布
  editorDataStore.addSandboxComponent({
    component: newComponent,
    canvasId: targetCanvasId.replace("editor-", ""),
  });
};

/**
 * 处理组件拖拽经过
 */
const handleComponentDragOver = (event: DragEvent): void => {
  event.preventDefault();
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "copy";
  }
};

/**
 * 显示拖拽提示区域
 */
const shouldShowDragTipsArea = (canvasItem: Partial<SandboxCanvas>) => {
  if (editorDataStore.dragCanvasId) {
    return (
      editorDataStore.dragStatus == "dragIn" &&
      canvasItem.id == editorDataStore.dragCanvasId
    );
  } else {
    return editorDataStore.dragStatus == "dragIn";
  }
};

// ==================== 缩放计算相关 ====================
/**
 * 计算全局容器缩放比例（基于 sandboxCanvasStyle 的高度）
 */

const calculateContainerScale = () => {
  if (!canvasContainerRef.value) return;
  containerScaleUpdateKey.value++;

  const actualContainerHeight = canvasContainerRef.value.offsetHeight;
  const actualContainerWidth = canvasContainerRef.value?.offsetWidth || 0;

  const standardCanvasHeight = currentSheet.value.sandboxCanvasStyle.height;
  const standardCanvasWidth = currentSheet.value.sandboxCanvasStyle.width;

  if (actualContainerHeight === standardCanvasHeight) {
    editorDataStore.setContainerHeightScale(1);
  } else {
    editorDataStore.setContainerHeightScale(
      actualContainerHeight / standardCanvasHeight
    );
    editorDataStore.setContainerWidthScale(
      actualContainerWidth / standardCanvasWidth
    );
  }

  if (shouldUseWidthScale.value) {
    editorDataStore.setContainerScale(
      currentSheet.value.sandboxCanvasStyle.widthScale
    );
  } else {
    editorDataStore.setContainerScale(
      currentSheet.value.sandboxCanvasStyle.heightScale
    );
  }
};

watch(
  () => editorDataStore.curSheetId,
  () => {
    calculateContainerScale();
  }
);

// ==================== 样式计算相关 ====================
/**
 * 获取预览区域项的样式
 */

const getPreviewAreaItemStyle = (
  canvasStyle: Partial<SandboxCanvas>
): Record<string, string> => {
  // Provide default empty style if container is not ready
  if (!canvasContainerRef.value) return {};

  // Get container dimensions
  const actualContainerWidth = canvasContainerRef.value.offsetWidth;
  const actualContainerHeight = canvasContainerRef.value.offsetHeight;

  // Get scale from store
  const currentScale = currentSheet.value.sandboxCanvasStyle.scale || 1;

  // Safely access canvasStyle properties with default values
  const itemWidth = canvasStyle.width ?? 0;
  let itemHeight = canvasStyle.height ?? 0;
  let itemLeft = canvasStyle.left ?? 0;
  let itemTop = canvasStyle.top ?? 0;

  const adjustedHeight =
    actualContainerHeight < currentSheet.value.sandboxCanvasStyle.height - 64
      ? actualContainerHeight
      : currentSheet.value.sandboxCanvasStyle.height - 64;

  if (canvasStyle.heightType === "auto") {
    if (shouldUseWidthScale.value) {
      itemHeight = adjustedHeight;
    } else {
      itemHeight =
        (canvasStyle.height ?? 0) *
        currentSheet.value.sandboxCanvasStyle.heightScale;
    }
  }

  if (canvasStyle.floatPosition === "left") {
    itemLeft = 0;
  }

  if (
    canvasStyle.floatPosition === "right" &&
    editorDataStore.sandboxCanvasStatus === "update"
  ) {
    itemLeft = canvasStyle.left ?? 0;
  }

  if (
    canvasStyle.floatPosition === "right" &&
    editorDataStore.sandboxCanvasStatus === "idle"
  ) {
    itemLeft = actualContainerWidth - itemWidth * currentScale;
    const sandboxCanvas = currentSheet.value.sandboxCanvas;
    const dockCanvas = canvasStyle.dock;
    dockCanvas &&
      dockCanvas.forEach((dockCanvasItem) => {
        if (!sandboxCanvas[dockCanvasItem].left) {
          sandboxCanvas[dockCanvasItem].left =
            itemLeft - sandboxCanvas[dockCanvasItem].width * currentScale;
        }
      });
    canvasStyle.left = itemLeft;
  }

  if (
    canvasStyle.floatPosition === "leftTop" &&
    canvasStyle.isPositionLeftScale
  ) {
    itemLeft = (canvasStyle.left ?? 0) * currentScale;
  }

  if (shouldUseWidthScale.value) {
    itemTop = (actualContainerHeight - adjustedHeight) / 2;
  }

  const computedStyle: Record<string, string> = {
    width: `${itemWidth * currentScale}px`,
    height: `${itemHeight}px`,
    left: `${itemLeft}px`,
    top: `${itemTop}px`,
    borderRadius: `${(canvasStyle.borderRadius ?? 0) * currentScale}px`,
  };

  return computedStyle;
};

/**
 * 获取拖拽提示区域样式
 */
const getDragTipsAreaStyle = (canvasStyle: Partial<SandboxCanvas>) => {
  const computedStyle: any = {};
  if (canvasStyle.borderRadius) {
    computedStyle.borderRadius = `${canvasStyle.borderRadius}px`;
  }
  return computedStyle;
};

// ==================== 预览模式相关 ====================
/**
 * 切换预览模式
 */
const handleTogglePreview = () => {
  isPreviewModeActive.value = !isPreviewModeActive.value;
};

// ==================== 容器尺寸变化处理 ====================
/**
 * ResizeObserver 实例
 */
let resizeObserver: ResizeObserver | null = null;

/**
 * 容器尺寸变化处理函数
 */
const handleContainerResize = () => {
  // 使用 nextTick 确保 DOM 更新完成后再计算
  nextTick(() => {
    editorDataStore.setSandboxCanvasStatus("idle");
    calculateContainerScale();
  });
};

// ==================== 初始化 ====================
// 初始化画布状态
editorDataStore.setSandboxCanvasStatus("idle");

// ==================== 生命周期钩子 ====================
onMounted(() => {
  // 监听 ESC 键退出预览模式
  window.addEventListener("keydown", (keyboardEvent) => {
    if (keyboardEvent.key === "Escape") {
      isPreviewModeActive.value = false;
    }
  });

  // 初始化容器缩放比例
  nextTick(() => {
    calculateContainerScale();
  });

  // 创建 ResizeObserver 监听容器尺寸变化
  if (canvasContainerRef.value) {
    resizeObserver = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      // 使用 requestAnimationFrame 优化性能
      requestAnimationFrame(() => {
        handleContainerResize();
      });
    });

    // 开始监听 canvasContainerRef 的尺寸变化
    resizeObserver.observe(canvasContainerRef.value);
  }
});

onUnmounted(() => {
  // 清理 ResizeObserver
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
});

const getPreviewAreaStyle = () => {
  const curSheet = currentSheet.value;
  return {
    backgroundImage: `url(${curSheet.backgroundUrl})`,
  };
};

const handleMouseDown = () => {
  editorDataStore.setCurComponent({ component: null, index: null });
  emit("blankClick");
};

const handleComponentsClick = (componentItem: {
  component: ComponentItem | null;
  index: number | null;
}) => {
  emit("componnetClick", componentItem);
};

const handlePreview = async () => {
  isPreviewModeActive.value = !isPreviewModeActive.value;
  await nextTick();
  toggle();
};

watch(() => isFullscreen.value, () => {
  if (!isFullscreen.value) {
    isPreviewModeActive.value = false
  }
})
// ==================== 暴露方法供父组件使用 ====================
defineExpose({
  handlePreview: handleTogglePreview, // 暴露预览切换方法（保持向后兼容的方法名）
  preview: handlePreview,
});
</script>
<style>
.preview-container {
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 10500px;
  background-color: #fff;
}
</style>
