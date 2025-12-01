<!--
 * @Author: yuanzengding
 * @Date: 2025-11-25 15:57:29
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 14:13:33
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
  name: "FbInspectorAlarm",
  ...createConfig({
    category: "inspector",
    name: "报警类型（过去30天）",
    component: "FbInspectorAlarm",
    icon: "icon-video",
  }),
});
const rand = (low, high) => Math.random() * (high - low) + low;
const option = computed(() => {
  return {
    xAxis: {
      type: "category",
      data: ["过滤器堵塞", "跳闸", "风机过载", "传感器错误"],
      axisLabel: {
        color: "rgba(102, 102, 102, 1)", // 设置颜色
        rotate: 30, // 旋转 30 度
        fontSize: 12 * props.scale, // 字体大小
      },
      axisLine: {
        show: false, // 不显示坐标轴线
      },
      axisTick: {
        show: false, // 不显示坐标轴线
      },
    },
    grid: {
      top: "10%",
      bottom: "30%",
      left: "15%",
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
        data: Array.from({ length: 4 }).map(() => rand(0, 100)),
        type: "bar",
        // 设置柱子宽度rgba(102, 102, 102, 1)
        barWidth: "24",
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
    ],
  };
});
</script>

<style lang="scss" scoped></style>
