<!--
 * @Author: yuanzengding
 * @Date: 2025-11-30 14:17:07
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 14:18:36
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
  name: "FbInspectorTemperature",
  ...createConfig({
    category: "inspector",
    name: "供气温度与设定点（过去8小时）",
    component: "FbInspectorTemperature",
    icon: "icon-video",
  }),
});
const rand = (low, high) => Math.random() * (high - low) + low;
const option = computed(() => {
  return {
    legend: {
      top: "5%",
      data: [
        {
          name: "供气温度",
          itemStyle: {
            opacity: 0,
          },
          textStyle: {
            fontSize: 12 * props.scale, // 字体大小
          },
        },
        {
          name: "设定点",
          itemStyle: {
            opacity: 0,
          },
          textStyle: {
            fontSize: 12 * props.scale, // 字体大小
          },
        },
      ],
    },
    xAxis: {
      type: "category",
      data: ["9:00", "12:00", "15:00", "18:00", "21:00", "24:00"],
      axisLabel: {
        color: "rgba(0, 0, 0, 0.7)", // 设置颜色
        fontSize: 12 * props.scale, // 字体大小
      },
      axisLine: {
        show: false, // 不显示坐标轴线
      },
      axisTick: {
        show: false, // 不显示坐标轴线
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: "dashed", // 虚线
          color: "rgba(102, 102, 102, 0.4)", // 设置颜色
        },
      },
    },
    grid: {
      top: "20%",
      bottom: "15%",
      left: "15%",
    },
    yAxis: {
      min: 15.25,
      max: 16.75,
      type: "value",
      axisLabel: {
        color: "rgba(0, 0, 0, 0.7)", // 设置颜色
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
        name: "供气温度",
        data: Array.from({ length: 6 }).map(() => rand(15.25, 16.75)),
        type: "line",
        // 点的大小
        symbolSize: 8 * props.scale,
        itemStyle: {
          color: "rgba(31, 139, 235, 1)",
        },
      },
      {
        name: "设定点",
        data: [],
        type: "line",
        lineStyle: {
          type: "dashed",
          width: 1 * props.scale, // 线宽
        },
        itemStyle: {
          color: "rgba(211, 47, 47, 1)",
        },
        markLine: {
          symbol: ["none", "none"], // 两端不显示箭头
          label: {
            show: false,
          },
          lineStyle: {
            color: "rgba(211, 47, 47, 1)",
            type: "dashed",
            width: 1 * props.scale, // 线宽
          },
          data: [
            {
              yAxis: rand(15.25, 16.75),
              name: "", // 可选
            },
          ],
        },
      },
    ],
  };
});
</script>

<style lang="scss" scoped></style>
