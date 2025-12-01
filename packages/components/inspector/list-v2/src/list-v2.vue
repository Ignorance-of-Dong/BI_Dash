<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 15:27:04
 * @Description: 
-->
<template>
  <div :class="ns.b()">
    <div :class="ns.e('header')">
      <!-- 背景 -->
      <div :class="ns.e('header-background')"></div>
      <!-- 标题 -->
      <span :class="ns.e('header-title')">
        <slot name="title">{{ config.title }}</slot>
      </span>
    </div>
    <template v-for="(item, index) in config.data.value">
      <div :class="ns.e('item')">
        <div :class="ns.e('item-index')">
          {{ index + 1 }}
        </div>
        <div :class="ns.e('item-info')">
          <slot
            v-bind="{
              value: item,
              key: config.data.key,
            }"
          >
            <div v-for="(_item, index) in config.data.key" :key="_item">
              <span>{{ _item }}</span>
              <span></span>
              <span>{{ item[_item] }}</span>
            </div>
          </slot>
        </div>
      </div>
    </template>
  </div>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorListV2Props } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbInspectorListV2",
  ...createConfig({
    category: "inspector",
    name: "列表V2",
    component: "FbInspectorListV2",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorListV2Props);
const ns = useNamespace("inspector-list-v2"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
