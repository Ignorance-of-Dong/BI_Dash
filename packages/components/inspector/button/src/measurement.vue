<!--
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:23:00
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 16:13:54
 * @Description: 
-->
<template>
  <Button
    :class="[ns.b()]"
    :config="{
      text: (config.text == '按钮' ? null : config.text) || '测量',
      type: 'measurement',
    }"
    :component-info="componentInfo"
    :editing="editing"
    :big-space-id="bigSpaceId"
  />
</template>
<script setup lang="ts">
import Button from "./button.vue";
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorButtonProps } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbInspectorMeasurementButton",
  ...createConfig({
    category: "inspector",
    name: "测量",
    component: "FbInspectorMeasurementButton",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorButtonProps);
const ns = useNamespace("inspector-measurement-button"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
