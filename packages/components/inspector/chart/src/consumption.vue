<!--
 * @Author: yuanzengding
 * @Date: 2025-11-25 15:57:29
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 16:19:01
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
  name: "FbInspectorConsumption",
  ...createConfig({
    category: "inspector",
    name: "电力/水消耗",
    component: "FbInspectorConsumption",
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
          name: "电力",
          itemStyle: {
            opacity: 0,
          },
          textStyle: {
            fontSize: 12 * props.scale, // 字体大小
          },
        },
        {
          name: "水",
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
      boundaryGap: false, // 去除两端留白
    },
    grid: {
      top: "20%",
      bottom: "15%",
      left: "15%",
    },
    yAxis: {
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
        name: "电力",
        data: Array.from({ length: 6 }).map(() => rand(0, 100)),
        type: "line",
        // 点的大小
        symbolSize: 8 * props.scale,
        itemStyle: {
          color: "rgba(31, 139, 235, 1)",
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(30, 140, 235, 1)",
            },
            {
              offset: 1,
              color: "rgba(30, 140, 235, 0.2)",
            },
          ]),
        },
      },
      {
        name: "水",
        data: Array.from({ length: 6 }).map(() => rand(0, 100)),
        type: "line",
        // 点的大小
        symbolSize: 8 * props.scale,
        itemStyle: {
          color: "rgba(88, 244, 255, 1)",
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(88, 244, 255, 1)",
            },
            {
              offset: 1,
              color: "rgba(88, 244, 255, 0.2)",
            },
          ]),
        },
      },
    ],
  };
});
</script>

<style lang="scss" scoped></style>
