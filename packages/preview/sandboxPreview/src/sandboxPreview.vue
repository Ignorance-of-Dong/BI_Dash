<!--
 * @Author: zhangzheng
 * @Date: 2025-10-28 10:43:51
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 14:41:02
 * @Description: 
-->
<template>
  <div
    :class="[ns.b()]"
    ref="sandboxPreviewPanelRef"
    :key="refreshTrigger"
    :style="getPreviewAreaStyle()"
  >
    <div
      :class="ns.e('area-item')"
      v-for="item in curSandboxSheets?.sandboxCanvas || []"
      :key="item.id"
      :id="item.id"
      :canvasId="item.id"
      v-memo="[refreshTrigger, spaceLevelId, curSheetId]"
      :style="getPreviewAreaItemStyle(item)"
    >
      <slot :name="item.id" />
      <div
        v-for="componentItem in item.components"
        :key="item.id"
        :style="getShapeItemStyleForComponent(componentItem)"
      >
        <component
          :is="componentItem.component"
          :class="componentItem.component"
          class="component"
          :type="componentItem.type"
          :componentInfo="componentItem"
          :id="componentItem.id"
          :key="componentItem.key"
          :config="componentItem.config"
          :componentId="componentItem.componentId"
          :scale="scaleStatus.scale"
          :bigSpaceId="bigSpaceId"
          @interactive="interactiveCallback"
        />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import {
  ref,
  onMounted,
  onUnmounted,
  nextTick,
  reactive,
  computed,
  watch,
} from "vue";
import { useNamespace } from "@factverse-bi/hooks";
import { clone } from "ramda";
import { useThrottleFn } from "@vueuse/core";
import { NEED_UNIT } from "@factverse-bi/constants/editor";
import { getShapeItemStyle } from "@factverse-bi/utils/editor/styleGenerator";
import {
  sandboxPreviewProps,
  ScaleStatus,
  PreviewAreaStyle,
  PreviewAreaItemStyle,
  ComponentWrapperStyle,
  ComponentStyle,
} from "./type";
import type {
  CanvasItem,
  ComponentData,
} from "@factverse-bi/store/editor/type";
import "../style";
import { useSpaceObjectStore } from "@factverse-bi/store/inspector";

const ns = useNamespace("sandbox-preview");

const sandboxPreviewPanelRef = ref<HTMLDivElement>();

const props = defineProps(sandboxPreviewProps);

const previewData = ref<any>(null);

watch(
  () => props.data,
  () => {
    previewData.value = clone(props.data);
  },
  {
    immediate: true,
    deep: true,
  }
);
const spaceObjectStore = useSpaceObjectStore();

const spaceLevelId = ref(1);
watch(
  () => spaceObjectStore.currentLevelId,
  (id) => {
    spaceLevelId.value = spaceObjectStore.SpaceObjectMap[id]?.level || 0;
  },
  {
    immediate: true,
  }
);

const curSheetId = computed(() => {
  if (previewData.value) {
    return previewData.value[spaceLevelId.value].sandbox.curSheetId;
  } else {
    return null;
  }
});

const curSandboxSheets = computed(() => {
  if (previewData.value) {
    return previewData.value[spaceLevelId.value].sandbox.sandboxSheets[
      curSheetId.value
    ];
  } else {
    return null;
  }
});

// 强制重新计算的触发器
const refreshTrigger = ref<number>(0);

const scaleStatus = reactive<ScaleStatus>({
  scale: 1,
  widthScale: 1,
  heightScale: 1,
});

const interactiveCallback = ({ event, componentInfo }) => {
  console.log(event, componentInfo);
  const interactive = componentInfo.interactive;
  if (interactive.actionType == "jumpSheet") {
    previewData.value[spaceLevelId.value].sandbox.curSheetId =
      interactive.sheetId;
  }
};

const getPreviewAreaItemStyle = (canvasItem: CanvasItem) => {
  // 获取预览容器尺寸
  const containerWidth =
    sandboxPreviewPanelRef.value?.offsetWidth || window.innerWidth;

  const containerHeight =
    sandboxPreviewPanelRef.value?.offsetHeight || window.innerHeight;
  const width = clone(canvasItem.width);
  let height = clone(canvasItem.height);
  let left = clone(canvasItem.left);
  let top = clone(canvasItem.top);

  const relHeight =
    containerHeight < curSandboxSheets.value.sandboxCanvasStyle.height
      ? containerHeight
      : curSandboxSheets.value.sandboxCanvasStyle.height;

  if (canvasItem.heightType === "auto") {
    if (isUseWidthScale.value) {
      height = relHeight;
    } else {
      height = containerHeight;
    }
  }

  if (canvasItem.floatPosition == "left") {
    left = 0;
  }
  if (canvasItem.floatPosition == "right") {
    left = canvasItem.left;
  }

  if (canvasItem.floatPosition == "right") {
    left = containerWidth - width * scaleStatus.scale;
    if (canvasItem.dock) {
      canvasItem.dock.forEach((dockItem) => {
        curSandboxSheets.value.sandboxCanvas[dockItem].left =
          left -
          curSandboxSheets.value.sandboxCanvas[dockItem].width *
            scaleStatus.scale;
      });
    }
  }

  if (canvasItem.floatPosition == "leftTop" && canvasItem.isPositionLeftScale) {
    left = canvasItem.left * scaleStatus.scale;
  }

  if (isUseWidthScale.value) {
    top = (containerHeight - relHeight) / 2;
  }

  if (canvasItem.floatPosition == "bottomCenter") {
    left = containerWidth / 2 - (width / 2) * scaleStatus.scale;
    height = height * scaleStatus.scale;
    top = containerHeight - height * scaleStatus.scale - 10;
  }

  let otherStyle: any = {};
  if (canvasItem.isFlex) {
    otherStyle = {
      display: "flex",
      flexWrap: "wrap",
      gap: canvasItem.flexGap * scaleStatus.scale + "px",
    };
  }

  const resultStyle = {
    width: width * scaleStatus.scale + "px",
    height: height + "px",
    left: left + "px",
    top: top + "px",
    borderRadius: canvasItem.borderRadius * scaleStatus.scale + "px",
    background: "#00800047",
    ...otherStyle,
  };

  return resultStyle;
};
// const isUseWidthScale = false;
const isUseWidthScale = computed<boolean>(() => {
  if (!sandboxPreviewPanelRef.value) return false;
  const containerWidth = sandboxPreviewPanelRef.value?.offsetWidth || 0;
  const canvasAllWidth: any = Object.values(
    curSandboxSheets.value.sandboxCanvas
  ).reduce((acc: number, item: CanvasItem) => {
    return acc + item.width;
  }, 0);
  return canvasAllWidth * scaleStatus.heightScale > containerWidth + 10;
});

const getShapeItemStyleForComponent = (
  componentItem: ComponentData
): ComponentWrapperStyle => {
  // 获取基础样式（不修改原始数据）

  if (componentItem.style) {
    const baseStyle = getShapeItemStyle(componentItem);

    // 使用 sandboxCanvasStyle 中的缩放比例
    const sandboxScale = scaleStatus.scale;
    const scaledStyle: ComponentWrapperStyle = { ...baseStyle };
    for (const styleKey in componentItem.style) {
      if (NEED_UNIT.includes(styleKey)) {
        scaledStyle[styleKey] = `${
          componentItem.style[styleKey] * sandboxScale
        }px`;
      } else {
        scaledStyle[styleKey] = componentItem.style[styleKey];
      }
    }
    return {
      ...scaledStyle,
      position: "absolute",
    };
  } else {
    return {};
  }
};

const getComponentStyle = (_style: ComponentData["style"]): ComponentStyle => {
  return {};
};

// 触发重新计算
const triggerRecalculation = () => {
  if (!sandboxPreviewPanelRef.value) return;

  refreshTrigger.value++;

  const containerHeight = sandboxPreviewPanelRef.value.offsetHeight;
  const containerWidth = sandboxPreviewPanelRef.value?.offsetWidth || 0;

  const standardHeight = curSandboxSheets.value.sandboxCanvasStyle.height;
  const standardWidth = curSandboxSheets.value.sandboxCanvasStyle.width;

  if (containerHeight === standardHeight) {
    scaleStatus.heightScale = 1;
  } else {
    scaleStatus.heightScale = containerHeight / standardHeight;
    scaleStatus.widthScale = containerWidth / standardWidth;
  }
  if (isUseWidthScale.value) {
    scaleStatus.scale = scaleStatus.widthScale;
  } else {
    scaleStatus.scale = scaleStatus.heightScale;
  }
};

// 窗口大小变化处理函数
const handleWindowResize = () => {
  // 使用 nextTick 确保 DOM 更新完成后再计算
  nextTick(() => {
    triggerRecalculation();
  });
};

const getPreviewAreaStyle = () => {
  const curSheet = props.data;
  return {
    backgroundImage: `url(${curSheet.backgroundUrl})`,
    "--scale": scaleStatus.scale,
  };
};

// 生命周期钩子
onMounted(() => {
  // 监听浏览器窗口大小变化
  window.addEventListener("resize", handleWindowResize);
  triggerRecalculation();
  console.log("开始监听浏览器窗口大小变化");
});

onUnmounted(() => {
  // 清理窗口大小变化监听器
  window.removeEventListener("resize", handleWindowResize);
  console.log("停止监听浏览器窗口大小变化");
});
</script>
