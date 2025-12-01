<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 14:11:49
 * @Description: 
-->
<template>
  <FbInspectorCard :class="ns.b()" :title="config.title">
    <FbChartPie :option />
  </FbInspectorCard>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { FbInspectorCard, FbChartPie } from "@factverse-bi/components";
import { inspectorD3PieProps } from "./type";
import "echarts-gl"; // 引入 3D 扩展
import { CanvasRenderer } from "echarts/renderers";
import * as echarts from "echarts/core";
import * as components from "echarts/components";
import { SurfaceChart } from "echarts-gl/charts";
import * as d3Components from "echarts-gl/components";
import "../style/index";
import { getPie3D } from "./utils";
import { computed } from "vue";
import { createConfig } from "@factverse-bi/utils/config";
echarts.use([
  CanvasRenderer,
  SurfaceChart,
  ...Object.values(components),
  ...Object.values(d3Components),
]);
defineOptions({
  name: "FbInspectorD3Pie",

  ...createConfig({
    category: "inspector",
    name: "3D饼图",
    component: "FbInspectorD3Pie",
    icon: "icon-video",
  }),
});

const rand = (low, high) => Math.random() * (high - low) + low;
const props = defineProps(inspectorD3PieProps);
const ns = useNamespace("inspector-D3-pie-card");

const option = computed(() => {
  const scale = props.scale;
  return getPie3D(
    props.config.data || [
      {
        name: "照明",
        value: rand(0, 30),
        itemStyle: {
          color: "rgba(61, 188, 190, 1)",
        },
      },
      {
        name: "安防",
        value: rand(0, 30),
        itemStyle: {
          color: "rgba(190, 229, 251, 1)",
        },
      },
      {
        name: "供暖",
        value: rand(0, 30),
        itemStyle: {
          color: "rgba(43, 142, 243, 1)",
        },
      },
      {
        name: "暖通",
        value: rand(0, 30),
        itemStyle: {
          color: "rgba(90, 216, 166, 1)",
        },
      },
      {
        name: "给排水",
        value: rand(0, 30),
        itemStyle: {
          color: "rgba(50, 85, 222, 1)",
        },
      },
      {
        name: "环境监测",
        value: rand(0, 30),
        itemStyle: {
          color: "rgba(85, 74, 241, 1)",
        },
      },
      {
        name: "消防",
        value: rand(0, 30),
        itemStyle: {
          color: "rgba(52, 157, 189, 1)",
        },
      },
    ],
    0.59,
    scale
  );
});
</script>
