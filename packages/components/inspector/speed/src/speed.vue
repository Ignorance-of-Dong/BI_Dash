<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-21 10:21:05
 * @Description: 
-->
<template>
  <div :class="ns.b()" speed>
    <span :class="ns.e('title')">速度调整</span>
    <el-radio-group
      size="small"
      v-model="roamMultiple"
      @change="handleRoamMultiple"
    >
      <el-radio :value="1" border>1X</el-radio>
      <el-radio :value="2" border>2X</el-radio>
      <el-radio :value="3" border>3X</el-radio>
    </el-radio-group>
  </div>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorSpeedProps, inspectorSpeedEmits } from "./type";
import "../style/index";
import { ref } from "vue";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbInspectorSpeed",
  ...createConfig({
    category: "inspector",
    name: "倍速",
    component: "FbInspectorSpeed",
    icon: "icon-video",
  }),
});
const emits = defineEmits(inspectorSpeedEmits);
const props = defineProps(inspectorSpeedProps);
const ns = useNamespace("inspector-speed");

const roamMultiple = ref(1);

const handleRoamMultiple = async (val: number) => {
  emits("change", val);
};
</script>
