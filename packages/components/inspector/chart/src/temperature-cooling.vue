<!--
 * @Author: yuanzengding
 * @Date: 2025-11-25 17:28:24
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 17:43:55
 * @Description: 
-->
<template>
  <Chart
    :config="{
      ...config,
      option: option,
    }"
    :scale="scale"
  />
</template>

<script setup lang="ts">
import Chart from "./chart.vue";
import { inspectorChartProps } from "./type";
import { computed } from "vue";
import { createConfig } from "@factverse-bi/utils/config";
import * as echarts from "echarts";

const props = defineProps(inspectorChartProps);

defineOptions({
  name: "FbInspectorTemperatureCooling",
  ...createConfig({
    category: "inspector",
    name: "温度与冷却",
    component: "FbInspectorTemperatureCooling",
    icon: "icon-video",
  }),
});
const rand = (low, high) => Math.random() * (high - low) + low;

const option = computed(() => ({
  tooltip: {
    trigger: "axis",
    axisPointer: {
      type: "cross",
      crossStyle: {
        color: "#999",
      },
    },
  },
  grid: {
    bottom: "10%",
  },
  legend: {
    top: "5%",
    itemWidth: 12 * props.scale, // 图例标记的宽度
    itemHeight: 12 * props.scale, // 图例标记的高度
    itemGap: 40 * props.scale,
    data: [
      {
        name: "inspector.fields.temperature",
        icon: "rect",
        itemStyle: {
          width: 12 * props.scale,
          height: 12 * props.scale,
        },
        textStyle: {
          fontSize: 12 * props.scale,
        },
      },
      {
        name: "inspector.fields.cooling",
        itemStyle: {
          opacity: 0,
        },
        textStyle: {
          fontSize: 12 * props.scale,
        },
      },
    ],
  },
  xAxis: [
    {
      type: "category",
      data: [
        "9:00",
        "10:00",
        "11:00",
        "12:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00",
        "17:00",
        "18:00",
        "19:00",
        "20:00",
        "21:00",
      ],
      axisLabel: {
        textStyle: {
          fontSize: 12 * props.scale,
        },
      },
    },
  ],
  yAxis: [
    {
      type: "value",
      min: 20,
      axisLabel: {
        textStyle: {
          fontSize: 12 * props.scale,
        },
      },
    },
  ],
  series: [
    {
      name: "inspector.fields.temperature",
      type: "bar",
      tooltip: {
        valueFormatter: function (value) {
          return value + " ml";
        },
      },
      data: Array.from({ length: 13 }, (_, i) => rand(20, 21)).reverse(),
      itemStyle: {
        // #2CA3DC #1E90F2  渐变
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: "#1E90F2",
          },
          {
            offset: 1,
            color: "#2CA3DC",
          },
        ]),
      },
    },
    {
      name: "inspector.fields.cooling",
      type: "line",
      // 去掉圆点
      symbol: "none",
      data: Array.from({ length: 13 }, (_, i) => rand(20, 21)).reverse(),
      itemStyle: {
        // 线的颜色
        color: "#E69F00",
      },
    },
  ],
}));
</script>

<style lang="scss" scoped></style>
