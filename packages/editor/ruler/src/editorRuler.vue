<!--
 * @Author: zhangzheng
 * @Date: 2025-09-25 19:15:11
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-20 10:21:17
 * @Description: 编辑器标尺组件 - 用于显示画布的刻度尺和当前选中组件的位置阴影
-->

<template>
  <!-- 标尺外层容器 -->
  <div
    :class="[ns.e('outer'), { [ns.em('outer', 'vertical')]: isVertical }]"
    :style="editorOuterStyle"
    ref="rulerContainerRef"
  >
    <!-- 标尺阴影层，用于遮挡滚动内容 -->
    <div :class="ns.e('shadow')" :style="editorOuterStyle" />

    <!-- 标尺滚动容器 -->
    <div :style="scrollContainerStyle" :class="ns.e('scroll')">
      <!-- 标尺主体 -->
      <div :class="[ns.b()]" :style="{ width: `${scaledRulerWidth}px` }">
        <!-- 当前选中组件的位置阴影 -->
        <div
          v-if="shouldShowComponentShadow"
          :style="componentShadowStyle"
          :class="ns.e('cur-shadow')"
        />
        <div
          :class="ns.e('line')"
          :style="{ width: `${scaledRulerWidth}px` }"
        />
        <div
          v-for="(tick, index) in tickMarks"
          :key="`tick-${index}`"
          :class="[ns.e('tick'), { [ns.em('tick', 'long')]: tick.isLong }]"
          :style="{ left: `${tick.position}px` }"
        >
          <span v-if="tick.isLong" :class="ns.e('tick-label')">
            {{ tick.label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, toRef, type CSSProperties } from "vue";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import { useNamespace } from "@factverse-bi/hooks";

// 类型导入
import type { TickMark, ScrollEventPayload } from "./type";
import { editorRulerProps, RULER_CONSTANTS } from "./type";

// ==================== 组件设置 ====================

const ns = useNamespace("editor-ruler");

const editorDataStore = useEditorDataStore();
const rulerContainerRef = ref<HTMLElement | null>(null);

const props = defineProps(editorRulerProps);

const emits = defineEmits<{
  "update:tickSize": [value: number];
}>();

// ==================== 响应式数据 ====================

const canvasStyleData = toRef(editorDataStore, "canvasStyleData");
const selectedComponent = toRef(editorDataStore, "curComponent");

// ==================== 基础计算属性 ====================

/**
 * @description: 判断当前标尺是否为垂直方向
 * @return {boolean} 如果是垂直方向，返回 true
 */
const isVertical = computed((): boolean => props.direction === "vertical");

/**
 * @description: 根据标尺方向获取标尺的尺寸（宽度或高度）
 * @return {number} 标尺的尺寸
 */
const rulerSize = computed((): number =>
  isVertical.value ? canvasStyleData.value.height : canvasStyleData.value.width
);

/**
 * @description: 获取当前画布的缩放比例
 * @return {number} 缩放比例 (e.g., 100)
 */
const currentScale = computed((): number => canvasStyleData.value.scale);

/**
 * @description: 计算缩放后的标尺宽度
 * @return {number} 缩放后的标尺宽度（px）
 */
const scaledRulerWidth = computed(
  (): number => (rulerSize.value * currentScale.value) / 100
);

// ==================== 父组件样式计算 ====================

// ==================== 组件阴影样式 ====================

/**
 * @description: 计算当前选中组件在标尺上显示的阴影样式
 * @return {CSSProperties} 阴影的样式对象
 */
const componentShadowStyle = computed((): CSSProperties => {
  if (!selectedComponent.value) {
    return {};
  }

  const component = selectedComponent.value;

  // 根据标尺方向计算位置和尺寸
  const position = isVertical.value
    ? component.style.top
    : component.style.left;

  const size = isVertical.value
    ? component.style.height
    : component.style.width;

  return {
    left: `${position}px`,
    width: `${size}px`,
  };
});

/**
 * @description: 判断是否应该显示组件位置的阴影
 * @return {boolean} 如果需要显示，返回 true
 */
const shouldShowComponentShadow = computed((): boolean =>
  Boolean(
    selectedComponent.value && selectedComponent.value.category !== "hidden"
  )
);

// ==================== 刻度计算 ====================

/**
 * @description: 计算标尺尺寸与画布宽度的比例
 * @return {number} 宽高比
 */
const aspectRatio = computed(
  (): number => rulerSize.value / canvasStyleData.value.width
);

/**
 * @description: 计算刻度之间的间隔
 * @detail 根据缩放比例和标尺尺寸动态调整刻度密度，以保持视觉上的清晰度
 * @return {number} 刻度间隔
 */
const tickInterval = computed((): number => {
  const scaleFactor =
    (RULER_CONSTANTS.SCALE_BASE_FACTOR * aspectRatio.value) /
    (rulerSize.value * currentScale.value);

  return (
    RULER_CONSTANTS.MIN_TICK_INTERVAL * Math.max(Math.floor(scaleFactor), 1)
  );
});

/**
 * @description: 计算缩放后的刻度间隔
 * @return {number} 缩放后的刻度间隔（px）
 */
const scaledTickInterval = computed(
  (): number => (tickInterval.value * currentScale.value) / 100
);

/**
 * @description: 生成标尺的刻度标记数组
 * @detail 每个标记包含位置、标签和是否为长刻度的信息
 * @return {TickMark[]} 刻度标记数组
 */
const tickMarks = computed((): TickMark[] => {
  const marks: TickMark[] = [];
  let currentValue = 0;

  while (currentValue <= rulerSize.value) {
    const isLong =
      currentValue %
        (RULER_CONSTANTS.LONG_TICK_INTERVAL * tickInterval.value) ===
      0;
    marks.push({
      position: (currentValue * currentScale.value) / 100,
      label: currentValue,
      isLong,
    });

    currentValue += tickInterval.value;
  }
  return marks;
});

// ==================== 样式计算 ====================

/**
 * @description: 计算标尺滚动容器的样式
 * @return {CSSProperties} 滚动容器的样式对象
 */
const scrollContainerStyle = computed(
  (): CSSProperties => ({
    width: `${rulerSize.value * 1.5}px`,
  })
);

/**
 * @description: 计算标尺外层容器的样式
 * @return {CSSProperties} 外层容器的样式对象
 */
const editorOuterStyle = computed(
  (): CSSProperties => ({
    width: isVertical.value
      ? `${props.size - RULER_CONSTANTS.RULER_HEIGHT}px`
      : "100%",
  })
);

// ==================== 方法定义 ====================

/**
 * @description: 处理标尺的滚动事件，同步滚动位置
 * @param {{ scrollLeft: number; scrollTop: number }} e - 滚动事件对象，包含水平和垂直滚动距离
 */
const handleScroll = (e: ScrollEventPayload): void => {
  const scrollPosition = isVertical.value ? e.scrollTop : e.scrollLeft;
  rulerContainerRef.value?.scrollTo(scrollPosition, 0);
};

// ==================== 监听器 ====================

/**
 * @description: 监听缩放后的刻度间隔变化，并将新值通过 emits 通知父组件
 * @detail 用于同步标尺刻度大小到其他相关组件
 */
watch(
  () => scaledTickInterval.value,
  (newTickSize: number) => {
    emits("update:tickSize", newTickSize);
  },
  { immediate: true }
);

// ==================== 组件暴露 ====================

/**
 * @description: 向父组件暴露方法和属性，以便外部调用
 */
defineExpose({
  /** 标尺滚动方法 */
  rulerScroll: handleScroll,
  /** 标尺DOM引用 */
  rulerContainerRef,
});
</script>
