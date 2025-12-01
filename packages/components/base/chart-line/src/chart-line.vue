<!--
 * @Author: xiaowei
 * @Date: 2025-10-31 15:56:37
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 14:34:07
 * @Description: 图片组件示例
-->
<template>
  <FbChart v-bind="props"></FbChart>
</template>
<script setup lang="ts">
import { FbChart } from "@factverse-bi/components";
import { chartLineProps } from "./type";
import { createConfig } from "@factverse-bi/utils/config";
defineOptions({
  name: "FbChartLine",
  ...createConfig({
    category: "base",
    name: "FbChartLine",
    icon: "icon-video",
  }),
});

const props = defineProps(chartLineProps);
</script>
