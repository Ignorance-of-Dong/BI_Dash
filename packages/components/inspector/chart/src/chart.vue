<!--
 * @Author: yuanzengding
 * @Date: 2025-11-20 11:31:21
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 16:00:14
 * @Description: 
-->
<template>
  <FbInspectorCard :class="ns.b()" :title="config.title">
    <FbChart :option="config.option" />
  </FbInspectorCard>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { FbInspectorCard, FbChart } from "@factverse-bi/components";
import { inspectorChartProps } from "./type";
import "../style";
defineOptions({
  name: "FbInspectorChart",
});

const props = defineProps(inspectorChartProps);
const ns = useNamespace("inspector-chart");
</script>
