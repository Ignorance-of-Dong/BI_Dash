<!--
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:23:00
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 17:21:09
 * @Description: 
-->
<template>
  <Button
    :class="[ns.b()]"
    :config="{
      text: (config.text == '按钮' ? null : config.text) || '关联关系',
      type: 'relation',
    }"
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
  name: "FbInspectorRelationButton",
  ...createConfig({
    category: "inspector",
    name: "关联关系",
    component: "FbInspectorRelationButton",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorButtonProps);
const ns = useNamespace("inspector-relation-button"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header
</script>
