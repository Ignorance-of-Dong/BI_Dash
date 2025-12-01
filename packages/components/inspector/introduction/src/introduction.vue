<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 14:13:25
 * @Description: 
-->
<template>
  <FbInspectorCard :class="ns.b()" :title="config.title">
    <div :class="ns.e('body')">
      <template v-for="(item, index) in option" :key="index">
        <div :class="ns.e('body-item')">
          <img :src="getImg(index)" alt="" />
          <span :class="ns.e('body-item_content')">
            <svg
              width="4"
              height="4"
              viewBox="0 0 4 4"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.27462 1.02917C4.0072 1.3989 4.0072 2.44492 3.27462 2.81465L1.45056 3.73526C0.785448 4.07095 -6.19888e-06 3.58754 -6.19888e-06 2.84252V1.0013C-6.19888e-06 0.25628 0.785449 -0.227122 1.45056 0.108562L3.27462 1.02917Z"
                fill="#FDBD00"
              />
            </svg>
            <span :class="ns.e('body-item_label')">{{ item.label }}</span>
            <span>
              <span :class="ns.e('body-item_value')">{{ item.value }}</span>
              <span :class="ns.e('body-item_unit')">{{ item.unit }}</span>
            </span>
          </span>
        </div>
      </template>
    </div>
  </FbInspectorCard>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorIntroductionProps } from "./type";
import park from "@factverse-bi/images/inspector/park.svg";
import building from "@factverse-bi/images/inspector/building.svg";
import architecture from "@factverse-bi/images/inspector/architecture.svg";
import "../style/index";
import { FbInspectorCard } from "@factverse-bi/components";
import { createConfig } from "@factverse-bi/utils/config";
import { computed } from "vue";

defineOptions({
  name: "FbInspectorIntroduction",
  ...createConfig({
    category: "inspector",
    name: "介绍",
    component: "FbInspectorIntroduction",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorIntroductionProps);
const ns = useNamespace("inspector-introduction");

const getImg = (index: number) => {
  return index == 0
    ? park
    : index == 1
    ? building
    : index == 2
    ? architecture
    : "";
};

const option = computed(() => {
  return (
    props.config.option || [
      {
        label: "园区面积",
        value: 19880,
        unit: "m²",
      },
      {
        label: "建筑面积",
        value: 9256,
        unit: "m²",
      },
      {
        label: "楼栋数量",
        value: 25,
        unit: "栋",
      },
    ]
  );
});
</script>
