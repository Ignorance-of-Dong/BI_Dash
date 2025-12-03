<!--
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:23:00
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 16:20:43
 * @Description: 
-->
<template>
  <Button
    :class="[ns.b()]"
    :config="{
      text: (config.text == '按钮' ? null : config.text) || '透明度',
      type: 'alpha',
    }"
    :component-info="componentInfo"
    :editing="editing"
    :big-space-id="bigSpaceId"
  ></Button>
</template>
<script setup lang="ts">
import Button from "./button.vue";
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorButtonProps } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbInspectorAlphaButton",
  ...createConfig({
    category: "inspector",
    name: "透明度",
    component: "FbInspectorAlphaButton",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorButtonProps);
const ns = useNamespace("inspector-alpha-button"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
