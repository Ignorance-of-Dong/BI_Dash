<!--
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:28:13
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 16:13:19
 * @Description: 
-->
<template>
  <Button
    :class="[ns.b()]"
    :config="{
      text: (config.text == '按钮' ? null : config.text) || '颜色',
      type: 'color',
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
  name: "FbInspectorColorButton",
  ...createConfig({
    category: "inspector",
    name: "颜色",
    component: "FbInspectorColorButton",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorButtonProps);
const ns = useNamespace("inspector-color-button"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
