<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-21 10:18:17
 * @Description: 
-->
<template>
  <div :class="ns.b()">
    <div :class="ns.e('header')">
      <!-- 背景 -->
      <div :class="ns.e('header-background')"></div>
      <!-- 标题 -->
      <span :class="ns.e('header-title')">
        <slot name="title">{{ title }}</slot>
      </span>
    </div>
    <div :class="ns.e('body')">
      <slot></slot>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorCardProps } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbInspectorCard",
  ...createConfig({
    category: "inspector",
    name: "卡片",
    component: "FbInspectorCard",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorCardProps);
const ns = useNamespace("inspector-card"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
