<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-21 10:19:42
 * @Description: 
-->
<template>
  <div :class="ns.b()">
    <slot>{{ text }}</slot>
    <div :class="ns.e('background')">
      <div :class="ns.e('background-inner')" v-for="_i in 2" :key="_i">
        <div v-for="i in 4" :key="i"></div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorFooterProps } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbInspectorFooter",
  ...createConfig({
    category: "inspector",
    name: "页脚",
    component: "FbInspectorFooter",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorFooterProps);
const ns = useNamespace("inspector-footer"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
