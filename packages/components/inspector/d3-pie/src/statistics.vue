<!--
 * @Author: yuanzengding
 * @Date: 2025-11-25 17:18:48
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 17:27:42
 * @Description: 
-->
<template>
  <D3Pie
    :config="{
      ...config,
      data: option,
    }"
    :scale="props.scale"
  />
</template>
<script setup lang="ts">
import D3Pie from "./d3-pie.vue";
import { inspectorD3PieProps } from "./type";
import { computed } from "vue";
import { createConfig } from "@factverse-bi/utils/config";
defineOptions({
  name: "FbInspectorStatistics",

  ...createConfig({
    category: "inspector",
    name: "设备统计",
    component: "FbInspectorStatistics",
    icon: "icon-video",
  }),
});

const rand = (low, high) => Math.random() * (high - low) + low;
const props = defineProps(inspectorD3PieProps);

const option = computed(() => {
  return (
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
    ]
  );
});
</script>
