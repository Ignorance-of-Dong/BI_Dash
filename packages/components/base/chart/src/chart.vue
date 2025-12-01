<!--
 * @Author: xiaowei
 * @Date: 2025-10-31 15:56:37
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 11:45:20
 * @Description: 图片组件示例
-->
<template>
  <VChart v-bind="props" autoresize></VChart>
</template>
<script setup lang="ts">
import "echarts";
import { use } from "echarts/core";
import { chartProps } from "./type";
import * as charts from "echarts/charts";
import { CanvasRenderer } from "echarts/renderers";
import * as components from "echarts/components";
import VChart from "vue-echarts";
console.log(charts);
use([CanvasRenderer, ...Object.values(components), ...Object.values(charts)]);
defineOptions({
  name: "FbChart",
});

const props = defineProps(chartProps);
</script>
