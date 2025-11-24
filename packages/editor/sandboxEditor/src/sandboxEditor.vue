<!--
 * @Author: zhangzheng
 * @Date: 2025-10-21 17:19:04
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-24 14:56:13
 * @Description: 
-->
<template>
  <FbEditorLayout>
    <template #header>
      <slot name="header" />
    </template>
    <div :class="ns.e('canvas-container')">
      <div
        :class="ns.e('preview-area')"
        :key="containerScaleUpdateKey"
        ref="canvasContainerRef"
        :style="getPreviewAreaStyle()"
        @mousedown="handleMouseDown"
      >
        <template v-if="containerScaleUpdateKey">
          <div
            :class="ns.e('preview-area-item')"
            v-for="canvasItem in editorDataStore.sandboxSheets[
              editorDataStore.curSheetId
            ].sandboxCanvas"
            v-show="canvasItem.dragged"
            :key="canvasItem.id"
            :ref="(domRef) => (canvasItemRefsMap[canvasItem.id] = domRef)"
            @drop="handleComponentDrop"
            :id="canvasItem.id"
            :canvasId="canvasItem.id"
            @dragover="handleComponentDragOver"
            :style="getPreviewAreaItemStyle(canvasItem)"
          >
            <template v-if="editorDataStore.curSheetId == 'backgroud'">
              <div class=""></div>
            </template>
            <template v-else>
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
            </template>
          </div>
        </template>
      </div>
      <editorSheets />
    </div>
    <FbSandboxPreview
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
    </FbSandboxPreview>
  </FbEditorLayout>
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

// ==================== Props & Store ====================
const ns = useNamespace("sandbox-editor");
const props = defineProps(sandboxEditorProps);
const editorDataStore = useEditorDataStore();

const emit = defineEmits(sandboxEditorEmits);

// ==================== Refs ====================
const canvasContainerRef: Ref<HTMLDivElement | null> = ref(null);
const canvasItemRefsMap: Ref<Record<string, any>> = ref({});
const containerScaleUpdateKey = ref(0);
const isPreviewModeActive = ref(false);

provide(
  "canvasContainerRef",
  computed(() => canvasContainerRef.value)
);

// ==================== Computed Properties ====================
/**
 * 判断是否使用宽度缩放
 * 当画布总宽度超过容器宽度时，使用宽度缩放
 */
const shouldUseWidthScale = computed(() => {
  if (!canvasContainerRef.value) return false;
  const containerWidth = canvasContainerRef.value?.offsetWidth || 0;
  const totalCanvasWidth = Object.values(
    editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvas
  ).reduce((accumulator, canvas) => {
    return accumulator + canvas.width;
  }, 0);

  return (
    totalCanvasWidth *
      editorDataStore.sandboxSheets[editorDataStore.curSheetId]
        .sandboxCanvasStyle.heightScale >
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

  const componentTemplate = props.componentList.find(
    (comp) => comp.component == draggedComponentId
  );
  const newComponent = clone(componentTemplate);
  if (!newComponent) {
    console.error("未找到对应的组件配置");
    return;
  }

  // 获取缩放比例，反推真实位置和尺寸
  const currentScale =
    editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvasStyle
      .scale || 1;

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
    editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvas[
      targetCanvasId.replace("editor-", "")
    ]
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

  const standardCanvasHeight =
    editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvasStyle
      .height;
  const standardCanvasWidth =
    editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvasStyle
      .width;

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
      editorDataStore.sandboxSheets[editorDataStore.curSheetId]
        .sandboxCanvasStyle.widthScale
    );
  } else {
    editorDataStore.setContainerScale(
      editorDataStore.sandboxSheets[editorDataStore.curSheetId]
        .sandboxCanvasStyle.heightScale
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
  const currentScale =
    editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvasStyle
      .scale || 1;

  // Safely access canvasStyle properties with default values
  const itemWidth = canvasStyle.width ?? 0;
  let itemHeight = canvasStyle.height ?? 0;
  let itemLeft = canvasStyle.left ?? 0;
  let itemTop = canvasStyle.top ?? 0;

  const adjustedHeight =
    actualContainerHeight <
    editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvasStyle
      .height -
      64
      ? actualContainerHeight
      : editorDataStore.sandboxSheets[editorDataStore.curSheetId]
          .sandboxCanvasStyle.height - 64;

  if (canvasStyle.heightType === "auto") {
    if (shouldUseWidthScale.value) {
      itemHeight = adjustedHeight;
    } else {
      itemHeight =
        (canvasStyle.height ?? 0) *
        editorDataStore.sandboxSheets[editorDataStore.curSheetId]
          .sandboxCanvasStyle.heightScale;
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
    const sandboxCanvas =
      editorDataStore.sandboxSheets[editorDataStore.curSheetId].sandboxCanvas;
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

// ==================== 窗口大小变化处理 ====================
/**
 * 窗口大小变化处理函数
 */
const handleWindowResize = () => {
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

  // 监听浏览器窗口大小变化
  window.addEventListener("resize", handleWindowResize);
  console.log("开始监听浏览器窗口大小变化");
});

onUnmounted(() => {
  // 清理窗口大小变化监听器
  window.removeEventListener("resize", handleWindowResize);
  console.log("停止监听浏览器窗口大小变化");
});

const getPreviewAreaStyle = () => {
  const curSheet = editorDataStore.sandboxSheets[editorDataStore.curSheetId];
  return {
    backgroundImage: `url(${curSheet.backgroundUrl})`,
  };
};

const handleMouseDown = () => {
  editorDataStore.setCurComponent({ component: null, index: null });
};

const handleComponentsClick = (componentItem: {
  component: ComponentItem | null;
  index: number | null;
}) => {
  emit("componnetClick", componentItem);
};

// ==================== 暴露方法供父组件使用 ====================
defineExpose({
  handlePreview: handleTogglePreview, // 暴露预览切换方法（保持向后兼容的方法名）
});
</script>
