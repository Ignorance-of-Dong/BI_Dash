<!--
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:23:00
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:31:28
 * @Description: 
-->
<template>
  <Button
    :class="[ns.b()]"
    :config="{
      text: (config.text == '按钮' ? null : config.text) || '批注',
      type: 'note',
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
  name: "FbInspectorNoteButton",
  ...createConfig({
    category: "inspector",
    name: "批注",
    component: "FbInspectorNoteButton",
    icon: "icon-note",
  }),
});

const props = defineProps(inspectorButtonProps);
const ns = useNamespace("inspector-note-button"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
