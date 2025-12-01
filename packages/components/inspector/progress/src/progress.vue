<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 17:14:04
 * @Description: 
-->
<template>
  <FbInspectorCard>
    <div :class="[ns.b()]">
      <template v-for="(item, index) in data">
        <div :class="[ns.e('list-item')]">
          <div :class="[ns.em('list-item', 'content')]">
            <span>{{ item.label }}</span>
            <span class="spacer"></span>
            <span>{{ item.number }}</span>
          </div>
          <div
            :class="[ns.em('list-item', 'progress')]"
            :style="{
              '--bg-color-0': item?.color?.[0] || '#4ADBF4',
              '--bg-color-1': item?.color?.[1] || '#2BA2DC',
              '--value': `${item.value || 0}%`,
            }"
          ></div>
        </div>
      </template>
    </div>
  </FbInspectorCard>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorProgressProps } from "./type";
import { FbInspectorCard } from "@factverse-bi/components";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";
import { computed } from "vue";

defineOptions({
  name: "FbInspectorProgress",
  ...createConfig({
    category: "inspector",
    name: "进度",
    component: "FbInspectorProgress",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorProgressProps);
const ns = useNamespace("inspector-progress");

const rand = (low, high) => Math.random() * (high - low) + low;
const data = computed<any>(() => {
  return [
    {
      label: "EQ01",
      ...(() => {
        const randomValue = rand(5, 21);
        return {
          value: Number(randomValue) as number,
          number: Number(randomValue) * 50,
        };
      })(),
      color: ["#4ADBF4", "#2BA2DC"],
    },
    {
      label: "EQ02",
      ...(() => {
        const randomValue = rand(5, 21);
        return {
          value: Number(randomValue) as number,
          number: Number(randomValue) * 50,
        };
      })(),
    },
    {
      label: "EQ03",
      ...(() => {
        const randomValue = rand(5, 21);
        return {
          value: Number(randomValue) as number,
          number: Number(randomValue) * 50,
        };
      })(),
    },
    {
      label: "EQ04",
      ...(() => {
        const randomValue = rand(5, 21);
        return {
          value: Number(randomValue) as number,
          number: Number(randomValue) * 50,
        };
      })(),
    },
    {
      label: "EQ05",
      ...(() => {
        const randomValue = rand(5, 21);
        return {
          value: Number(randomValue) as number,
          number: Number(randomValue) * 50,
        };
      })(),
    },
  ];
});
</script>
