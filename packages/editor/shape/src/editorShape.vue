<!--
 * @Author: zhangzheng
 * @Date: 2025-10-14 17:28:22
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 11:28:20
-->
<template>
  <div
    :class="[ns.b()]"
    :id="domId"
    ref="shapeInnerRef"
    @mousedown="handleInnerMouseDownOnShape"
  >
    <template v-if="active">
      <div
        v-for="item in pointList"
        :key="item"
        :class="ns.e('point')"
        :style="getPointStyle(item)"
        @mousedown="handleMouseDownOnPoint(item, $event)"
      ></div>
    </template>
    <div :class="ns.e('inner')">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, type ComputedRef } from "vue";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { useLocale, useNamespace } from "@factverse-bi/hooks";
import handleComponentResizeByPoint from "@factverse-bi/utils/editor/componentResizeHandler";
import {
  type ResizePointPosition,
  type CursorStyle,
  type ResizePointStyle,
  editorShapeProps,
  editorShapeEmits,
} from "./type";
import { CANVAS_CONSTANTS } from "@factverse-bi/constants/editor";
import {
  positionChange,
  reArrangeComponents,
} from "@factverse-bi/utils/editor/canvasLayoutManager";
import { clone } from "ramda";

import "../style";
import { ComponentData } from "@factverse-bi/store/editor/type";

// 计算属性的inject
const canvasContainerRef =
  inject<ComputedRef<HTMLDivElement>>("canvasContainerRef");

const ns = useNamespace("editor-shape");
const { t } = useLocale();

defineOptions({
  name: "FbEditorShape",
});

const props = defineProps(editorShapeProps);

const emit = defineEmits(editorShapeEmits);

const domId = ref<string>("shape-id-" + props.element.id);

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
const pointList: ResizePointPosition[] = [...CANVAS_CONSTANTS.RESIZE_POINTS];
const editorDataStore = useEditorDataStore();
const active = computed<boolean>(() => {
  return editorDataStore.curComponent?.id === props.element.id;
});
const isActive = (): boolean => {
  return active.value;
};

/**
 * 获取调整点的样式
 * @param point 调整点位置
 * @returns 调整点样式对象
 */
const getPointStyle = (point: ResizePointPosition): ResizePointStyle => {
  let { width, height } = props.element.style;

  // 如果是沙盒模式，需要应用缩放比例
  if (editorDataStore.mode === "sandbox") {
    const canvasScale = currentSheet.value.sandboxCanvasStyle.scale || 1;
    width = width * canvasScale;
    height = height * canvasScale;
  }

  width = width - 2;
  height = height - 2;

  const hasT = /t/.test(point);
  const hasB = /b/.test(point);
  const hasL = /l/.test(point);
  const hasR = /r/.test(point);

  let newLeft = 0;
  let newTop = 0;

  // 四个角的点
  if (point.length === 2) {
    newLeft = hasL ? 0 : width;
    newTop = hasT ? 0 : height;
  } else {
    // 上下两点的点，宽度居中
    if (hasT || hasB) {
      newLeft = width / 2;
      newTop = hasT ? 0 : height;
    }

    // 左右两边的点，高度居中
    if (hasL || hasR) {
      newLeft = hasL ? 0 : width;
      newTop = Math.floor(height / 2);
    }
  }

  // 根据调整点位置确定鼠标光标样式
  const cursor = getCursorStyle(point);

  const style: ResizePointStyle = {
    marginLeft: "-4px",
    marginTop: "-4px",
    left: `${newLeft}px`,
    top: `${newTop}px`,
    cursor,
  };

  return style;
};

/**
 * 根据调整点位置获取对应的鼠标光标样式
 * @param point 调整点位置
 * @returns 鼠标光标样式
 */
const getCursorStyle = (point: ResizePointPosition): CursorStyle => {
  const cursorMap: Record<ResizePointPosition, CursorStyle> = {
    lt: "nw-resize", // 左上角 - 西北方向调整
    t: "n-resize", // 上边 - 北方向调整
    rt: "ne-resize", // 右上角 - 东北方向调整
    r: "e-resize", // 右边 - 东方向调整
    rb: "se-resize", // 右下角 - 东南方向调整
    b: "s-resize", // 下边 - 南方向调整
    lb: "sw-resize", // 左下角 - 西南方向调整
    l: "w-resize", // 左边 - 西方向调整
  };

  return cursorMap[point] || "default";
};

/**
 * 处理调整点的鼠标按下事件
 * @param point 调整点位置
 * @param e 鼠标事件
 */
const handleMouseDownOnPoint = (point: ResizePointPosition, e: MouseEvent) => {
  if (!editorDataStore.spaces) return;
  // 阻止事件冒泡
  e.preventDefault();
  e.stopPropagation();

  const target = e.target as HTMLElement;
  if (!target) return;

  // 复制样式对象，避免直接修改原对象
  const style = { ...props.defaultStyle };

  // 获取缩放比例
  const canvasStyleScale =
    editorDataStore.mode === "sandbox"
      ? currentSheet.value.sandboxCanvasStyle.scale || 1
      : 1;

  // 组件中心点（基于真实坐标）
  const center = {
    x: style.left + style.width / 2,
    y: style.top + style.height / 2,
  };

  // 获取画布位移信息
  const editorRectInfo =
    editorDataStore.editorMap[props.canvasId]?.getBoundingClientRect();
  if (!editorRectInfo) {
    return;
  }

  // 获取调整点的位置信息
  const pointRect = target.getBoundingClientRect();

  // 当前点击圆点相对于画布的坐标（需要反推为真实坐标）
  const curPoint = {
    x: Math.round(
      (pointRect.left - editorRectInfo.left + target.offsetWidth / 2) /
        canvasStyleScale
    ),
    y: Math.round(
      (pointRect.top - editorRectInfo.top + target.offsetHeight / 2) /
        canvasStyleScale
    ),
  };

  // 获取对称点的坐标（基于真实坐标计算）
  const symmetricPoint = {
    x: center.x - (curPoint.x - center.x),
    y: center.y - (curPoint.y - center.y),
  };

  let isFirst = true;

  const originalCanvasData = clone(
    currentSheet.value.sandboxCanvas[props.canvasId]
  );

  // 鼠标移动处理函数
  const handleMouseMove = (moveEvent: MouseEvent) => {
    if (!editorDataStore.spaces) return "";

    if (isFirst) {
      isFirst = false;
      return;
    }
    editorDataStore.setSandboxCanvasStatus("update");

    // 获取缩放比例
    const canvasStyleScale =
      editorDataStore.mode === "sandbox"
        ? currentSheet.value.sandboxCanvasStyle.scale || 1
        : 1;

    // 计算当前鼠标位置相对于画布的坐标（需要反推为真实坐标）
    const curPosition = {
      x:
        (moveEvent.clientX - Math.round(editorRectInfo.left)) /
        canvasStyleScale,
      y:
        (moveEvent.clientY - Math.round(editorRectInfo.top)) / canvasStyleScale,
    };

    // 使用简化版本的计算函数（不包含旋转和比例锁定逻辑）
    const editorCanvas = editorDataStore.editorMap[props.canvasId];
    const clientRect = editorCanvas?.getBoundingClientRect();
    const canvasData =
      editorDataStore.spaces[currentSpaceId.value].sandbox.sandboxSheets[
        currentSheetId.value
      ].sandboxCanvas[props.canvasId];

    // 反推真实画布尺寸用于计算
    const realClientRect = {
      ...clientRect,
      width: (clientRect?.width || 0) / canvasStyleScale,
      height: (clientRect?.height || 0) / canvasStyleScale,
    };

    handleComponentResizeByPoint(
      realClientRect,
      point,
      style,
      curPosition,
      {
        center,
        curPoint,
        symmetricPoint,
      },
      editorDataStore.mode,
      canvasData,
      originalCanvasData,
      props.element.id
    );

    editorDataStore.setDragStatus("dragIn");

    // 更新组件样式（这里的 style 是真实坐标，未经过缩放）✅
    Object.assign(props.element.style, style);
  };

  // 鼠标释放处理函数
  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
    editorDataStore.setDragStatus("idle");

    if (editorDataStore.mode == "sandbox") {
      const curSheetSandboxCanvas = currentSheet.value.sandboxCanvas;
      const canvasData = curSheetSandboxCanvas[props.canvasId];
      reArrangeComponents(canvasData, canvasData.layout);

      // 批量重置位置
      canvasData.components.forEach((item: ComponentData) => {
        item.style.left = 0;
        item.style.width = style.width;
      });
      const docWidth = document.body.clientWidth;
      if (curSheetSandboxCanvas[props.canvasId].floatPosition == "right") {
        curSheetSandboxCanvas[props.canvasId].left =
          (canvasContainerRef?.value?.offsetWidth || docWidth) - style.width;
        curSheetSandboxCanvas[props.canvasId].width = style.width;
      }

      editorDataStore.recordSandboxSnapshot();
    }
    // 调整完成后的回调处理
  };

  // 添加全局鼠标事件监听
  document.addEventListener("mousemove", handleMouseMove);
  document.addEventListener("mouseup", handleMouseUp);
};

const shapeInnerRef = ref<HTMLDivElement | null>(null);
const handleInnerMouseDownOnShape = (e: MouseEvent) => {
  console.log(t("bi.editor.fields.dropped"));

  editorDataStore.setCurComponent({
    component: props.element,
    index: props.index,
  });

  console.log(
    t("bi.editor.fields.currentComponent"),
    editorDataStore.curComponent
  );
  console.log(t("bi.editor.fields.currentStatus"), isActive());

  emit("componnetClick", props.element);
  e.stopPropagation();
  const originalStyle = clone(props.defaultStyle);
  const pos = { ...props.defaultStyle };
  const startY = e.clientY;
  const startX = e.clientX;

  const editorCanvas = editorDataStore.editorMap[props.canvasId];

  // 如果直接修改属性，值的类型会变为字符串，所以要转为数值型
  const startTop = Number(pos.top);
  const startLeft = Number(pos.left);
  let isFirst = true;

  const move = (moveEvent: MouseEvent) => {
    if (isFirst) {
      isFirst = false;
      return;
    }
    editorDataStore.setDragStatus("dragIn", props.canvasId);
    const clientRect = editorCanvas?.getBoundingClientRect();

    // 获取缩放比例
    const canvasStyleScale =
      editorDataStore.mode === "sandbox"
        ? currentSheet.value.sandboxCanvasStyle.scale || 1
        : 1;

    const curX = moveEvent.clientX;
    const curY = moveEvent.clientY;

    // 计算移动距离并反推为真实距离
    let top = (curY - startY) / canvasStyleScale + startTop;
    let left = (curX - startX) / canvasStyleScale + startLeft;

    // 反推真实画布尺寸用于边界判断
    const realWidth = (clientRect?.width || 0) / canvasStyleScale;
    const realHeight = (clientRect?.height || 0) / canvasStyleScale;

    if (left < 0) left = 0;
    if (top < 0) top = 0;
    if (left > realWidth - pos.width) {
      left = realWidth - pos.width;
    }
    if (top > realHeight - pos.height) {
      top = realHeight - pos.height;
    }
    pos["top"] = top;
    pos["left"] = left;

    editorDataStore.setShapeStyle(pos);
  };

  const up = () => {
    document.removeEventListener("mousemove", move);
    document.removeEventListener("mouseup", up);

    if (editorDataStore.mode == "sandbox") {
      const canvasData = currentSheet.value.sandboxCanvas[props.canvasId];
      const resultStyle = positionChange(
        originalStyle,
        pos,
        canvasData,
        props.element.id
      );
      editorDataStore.setShapeStyle(resultStyle as any);
      reArrangeComponents(canvasData, canvasData.layout);
      editorDataStore.recordSandboxSnapshot();
    }
    editorDataStore.setDragStatus("idle");
  };

  document.addEventListener("mousemove", move);
  document.addEventListener("mouseup", up);
};
</script>
