<!--
 * @Author: xiaowei
 * @Date: 2025-10-31 15:56:37
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 14:34:25
 * @Description: 图片组件示例
-->
<template>
  <FbChart v-bind="props"></FbChart>
</template>
<script setup lang="ts">
import { FbChart } from "@factverse-bi/components";
import { chartPieProps } from "./type";
import { createConfig } from "@factverse-bi/utils/config";
defineOptions({
  name: "FbChartPie",
  ...createConfig({
    category: "base",
    name: "FbChartPie",
    icon: "icon-video",
  }),
});

const props = defineProps(chartPieProps);
</script>
