<!--
 * @Author: yuanzengding
 * @Date: 2025-11-25 15:57:29
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 16:16:24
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
  name: "FbInspectorWorkType",
  ...createConfig({
    category: "inspector",
    name: "工单类型",
    component: "FbInspectorWorkType",
    icon: "icon-video",
  }),
});
const rand = (low, high) => Math.random() * (high - low) + low;
const option = computed(() => {
  return {
    xAxis: {
      type: "category",
      data: ["高", "中", "低", "警告"],
      axisLabel: {
        color: "rgba(102, 102, 102, 1)", // 设置颜色
        fontSize: 14 * props.scale, // 字体大小
      },
      axisLine: {
        show: false, // 不显示坐标轴线
      },
      axisTick: {
        show: false, // 不显示坐标轴线
      },
    },
    grid: {
      top: "20%",
      bottom: "15%",
      left: "15%",
    },
    legend: {
      right: 20 * props.scale,
      top: 10 * props.scale,
      itemWidth: 12 * props.scale, // 图例标记的宽度
      itemHeight: 12 * props.scale, // 图例标记的高度
      data: [
        {
          name: "已解决",
          icon: "rect",
          textStyle: {
            fontSize: 12 * props.scale, // 字体大小
          },
        },
        {
          name: "未解决",
          icon: "rect",
          textStyle: {
            fontSize: 12 * props.scale, // 字体大小
          },
        },
      ],
    },
    yAxis: {
      type: "value",
      axisLabel: {
        color: "rgba(102, 102, 102, 1)", // 设置颜色
        fontSize: 12 * props.scale, // 字体大小
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: "dashed", // 虚线
          color: "rgba(102, 102, 102, 0.4)", // 设置颜色
        },
      },
    },
    series: [
      {
        data: Array.from({ length: 4 }, () => rand(20, 80)),
        type: "bar",
        name: "已解决",
        // 设置柱子宽度rgba(102, 102, 102, 1)
        barWidth: "15",
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 1,
              color: "rgba(33, 76, 162, 1)",
            },
            {
              offset: 0,
              color: "rgba(30, 144, 242, 1)",
            },
          ]),
        },
      },
      {
        data: Array.from({ length: 4 }, () => rand(20, 80)),
        type: "bar",
        name: "未解决",
        // 设置柱子宽度rgba(102, 102, 102, 1)
        barWidth: 15 * props.scale,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 1,
              color: "rgba(234, 162, 7, 1)",
            },
            {
              offset: 0,
              color: "rgba(229, 197, 69, 1)",
            },
          ]),
        },
      },
    ],
  };
});
</script>

<style lang="scss" scoped></style>
