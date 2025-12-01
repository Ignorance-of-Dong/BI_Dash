<!--
 * @Author: xiaowei
 * @Date: 2025-10-31 15:56:37
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 14:30:05
 * @Description: 图片组件示例
-->
<template>
  <FbChart v-bind="props"></FbChart>
</template>
<script setup lang="ts">
import { FbChart } from "@factverse-bi/components";
import { chartBarProps } from "./type";
import { createConfig } from "@factverse-bi/utils/config";
defineOptions({
  name: "FbChartBar",
  ...createConfig({
    category: "base",
    name: "FbChartBar",
    icon: "icon-video",
  }),
});

const props = defineProps(chartBarProps);
</script>
